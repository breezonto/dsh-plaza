/**
 * dsh-plaza — Host half.
 *
 * A base service (`ctx.plaza`) that dependent plugins register data providers
 * into. It owns:
 *   - the provider registry, with the abstract `transform(data) -> corpora`
 *     contract that dependent plugins implement;
 *   - durable cross-session persistence through the shipped JSON storage
 *     backend (`ctx.storage`) — per-provider metadata, per-tab records, and the
 *     Tab Manager state (the ordered set of open tabs + the active tab);
 *   - a small same-origin HTTP API (`/api/plaza`) that the browser half uses to
 *     read/write those records and the tab state, and to ask a provider for its
 *     corpora text.
 */
import { Service } from '@deepseek-ai/cordis'
import { mkdir, writeFile } from 'node:fs/promises'
import { join, resolve } from 'node:path'
import { homedir } from 'node:os'

/**
 * One KV unit. `records` holds one record per tab (keyed by tab id; for the
 * auto-created first tab of a provider the tab id equals the provider id, so
 * legacy records keep working). `meta` holds provider metadata. `state` holds
 * the Tab Manager state under the fixed key `tabs`.
 */
const UNIT = { name: 'plaza', version: 1, tables: ['records', 'meta', 'state'], hasGlobal: false }

/** Tab ids become per-record keys; keep them path-safe. */
const SAFE_KEY_RE = /^[a-zA-Z0-9_-]+$/
const isSafeKey = (value) => typeof value === 'string' && SAFE_KEY_RE.test(value)

/** Where snapshots land unless the user configures another directory. */
function defaultOutputPath() {
  const home = process.env.DSH_HOME || join(homedir(), '.dsh')
  return join(home, 'plaza-snapshots')
}

function json(res, status, body) {
  const text = JSON.stringify(body)
  res.writeHead(status, {
    'content-type': 'application/json; charset=utf-8',
    'cache-control': 'no-store',
    'content-length': Buffer.byteLength(text),
  })
  res.end(text)
}

function fail(res, status, message) {
  json(res, status, { error: message })
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = []
    let size = 0
    req.on('data', (chunk) => {
      size += chunk.length
      if (size > 32 * 1024 * 1024) {
        reject(new Error('request body too large'))
        req.destroy()
        return
      }
      chunks.push(chunk)
    })
    req.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')))
    req.on('error', reject)
  })
}

export default class Plaza extends Service {
  static inject = ['storage', 'webServer']

  constructor(ctx) {
    super(ctx, 'plaza')
    this.providers = new Map()
    this.unit = null
    ctx.effect(() => ctx.webServer.register(this.route()), 'plaza: http route')
    ctx.effect(() => () => {
      if (this.unit !== null) void this.unit.then((unit) => unit.close())
    }, 'plaza: close storage unit')
  }

  /** Open (once) the storage unit the records live in. */
  open() {
    if (this.unit === null) {
      const backend = this.ctx.storage.backend.get('json')
      if (backend?.kv === undefined) {
        this.unit = Promise.reject(new Error('plaza: json storage backend is not available'))
      } else {
        this.unit = backend.kv.open(UNIT).catch((error) => {
          this.unit = null
          throw error
        })
      }
    }
    return this.unit
  }

  /**
   * Register a data provider. `def` is the abstract provider contract:
   *   { id, label, description, transform(data) => string }
   * The dependent plugin supplies `transform`, which turns its own data into
   * LLM-readable corpora text. Returns a disposer.
   */
  registerProvider(def) {
    if (def === null || typeof def !== 'object' || typeof def.id !== 'string' || def.id.length === 0) {
      throw new Error('plaza: provider requires a non-empty string id')
    }
    if (this.providers.has(def.id)) {
      throw new Error(`plaza: provider '${def.id}' is already registered`)
    }
    this.providers.set(def.id, def)
    void this.persistMeta(def)
    return () => {
      if (this.providers.get(def.id) === def) this.providers.delete(def.id)
    }
  }

  /** Provider metadata only — transform functions never leave the Host. */
  listProviders() {
    return [...this.providers.values()].map(({ id, label, description }) => ({ id, label, description }))
  }

  async transform(providerId, data) {
    const provider = this.providers.get(providerId)
    if (provider === undefined) throw new Error(`plaza: no provider '${providerId}'`)
    if (typeof provider.transform !== 'function') throw new Error(`plaza: provider '${providerId}' declares no transform`)
    const text = await provider.transform(data)
    if (typeof text !== 'string') throw new Error(`plaza: provider '${providerId}' transform must return a string`)
    return text
  }

  async persistMeta(def) {
    try {
      const unit = await this.open()
      await unit.putRecord('meta', def.id, { id: def.id, label: def.label, description: def.description })
    } catch (error) {
      this.ctx.logger.warn(`plaza: could not persist metadata for '${def.id}': ${String(error)}`)
    }
  }

  /** Sanitize a raw tab object against the registered providers. */
  sanitizeTab(tab, byId) {
    if (tab === null || typeof tab !== 'object') return null
    if (typeof tab.id !== 'string' || typeof tab.providerId !== 'string') return null
    if (!isSafeKey(tab.id)) return null
    const provider = byId.get(tab.providerId)
    if (provider === undefined) return null
    return {
      id: tab.id,
      providerId: tab.providerId,
      label: typeof tab.label === 'string' && tab.label !== '' ? tab.label : provider.label,
    }
  }

  /**
   * The current Tab Manager state: the ordered open tabs plus the active tab.
   * A missing/empty persisted state is bootstrapped to one tab per registered
   * provider (tab id === provider id, so pre-existing per-provider records keep
   * binding) and then persisted, so the restored state is stable across runs.
   */
  async getState() {
    const unit = await this.open()
    const snapshot = await unit.loadAll()
    const saved = snapshot.tables.state?.tabs ?? null
    const providers = this.listProviders()
    const byId = new Map(providers.map((provider) => [provider.id, provider]))
    const seen = new Set()
    const tabs = []

    if (saved !== null && typeof saved === 'object' && Array.isArray(saved.tabs)) {
      for (const tab of saved.tabs) {
        const clean = this.sanitizeTab(tab, byId)
        if (clean === null || seen.has(clean.id)) continue
        seen.add(clean.id)
        tabs.push(clean)
      }
    }

    let activeTabId = null
    if (tabs.length === 0) {
      for (const provider of providers) {
        tabs.push({ id: provider.id, providerId: provider.id, label: provider.label })
        seen.add(provider.id)
      }
      activeTabId = tabs[0]?.id ?? null
    } else {
      activeTabId = typeof saved?.activeTabId === 'string' && seen.has(saved.activeTabId)
        ? saved.activeTabId
        : tabs[0].id
    }

    const state = { tabs, activeTabId }
    const savedKey = saved === null || saved === undefined
      ? null
      : JSON.stringify({ tabs: saved.tabs ?? [], activeTabId: saved.activeTabId ?? null })
    if (savedKey === null || savedKey !== JSON.stringify(state)) {
      await unit.putRecord('state', 'tabs', state)
    }
    return state
  }

  /** Validate, sanitize, and persist a client-supplied Tab Manager state. */
  async putState(input) {
    const unit = await this.open()
    const providers = this.listProviders()
    const byId = new Map(providers.map((provider) => [provider.id, provider]))
    const seen = new Set()
    const tabs = []
    const rawTabs = input !== null && typeof input === 'object' && Array.isArray(input.tabs) ? input.tabs : []
    for (const tab of rawTabs) {
      const clean = this.sanitizeTab(tab, byId)
      if (clean === null || seen.has(clean.id)) continue
      seen.add(clean.id)
      tabs.push(clean)
    }
    let activeTabId = null
    if (tabs.length > 0) {
      activeTabId = typeof input?.activeTabId === 'string' && seen.has(input.activeTabId)
        ? input.activeTabId
        : tabs[0].id
    }
    const state = { tabs, activeTabId }
    await unit.putRecord('state', 'tabs', state)
    return state
  }

  async getTabRecord(tabId) {
    const snapshot = await (await this.open()).loadAll()
    return snapshot.tables.records?.[tabId]
  }

  async putTabRecord(tabId, record) {
    const unit = await this.open()
    await unit.putRecord('records', tabId, record)
    return record
  }

  async deleteTabRecord(tabId) {
    const unit = await this.open()
    await unit.deleteRecord('records', tabId)
  }

  /** Plaza settings (persisted in the `state` table under the key `settings`). */
  async getSettings() {
    const snapshot = await (await this.open()).loadAll()
    const saved = snapshot.tables.state?.settings ?? null
    const outputPath = saved !== null && typeof saved.outputPath === 'string' && saved.outputPath.trim() !== ''
      ? saved.outputPath.trim()
      : defaultOutputPath()
    return { outputPath }
  }

  async putSettings(input) {
    const raw = input !== null && typeof input === 'object' && typeof input.outputPath === 'string'
      ? input.outputPath.trim()
      : ''
    const settings = { outputPath: raw === '' ? defaultOutputPath() : raw }
    const unit = await this.open()
    await unit.putRecord('state', 'settings', settings)
    return settings
  }

  /** Decode a `data:image/...;base64,...` URL and write it into the output directory. */
  async saveSnapshot(dataUrl) {
    const settings = await this.getSettings()
    const dir = resolve(settings.outputPath)
    await mkdir(dir, { recursive: true })
    const match = /^data:image\/(png|jpeg|jpg);base64,([A-Za-z0-9+/=]+)$/.exec(String(dataUrl ?? ''))
    if (match === null) throw new Error('plaza: snapshot data must be a base64 image data URL')
    const ext = match[1] === 'jpeg' ? 'jpg' : match[1]
    const stamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\..+$/, '').replace('T', '-')
    const filePath = join(dir, `plaza-${stamp}.${ext}`)
    await writeFile(filePath, Buffer.from(match[2], 'base64'))
    return filePath
  }

  route() {
    return {
      kind: 'prefix',
      path: '/api/plaza',
      handler: async (req, res) => {
        try {
          const url = new URL(req.url ?? '/', 'http://x')
          const rest = url.pathname.slice('/api/plaza'.length).replace(/^\/+/, '')
          const segments = rest === '' ? [] : rest.split('/')
          const method = (req.method ?? 'GET').toUpperCase()

          if (method === 'GET' && segments.length === 0) {
            const [providers, state] = await Promise.all([this.listProviders(), this.getState()])
            json(res, 200, { providers, state })
            return
          }

          if (method === 'PUT' && segments.length === 1 && segments[0] === 'state') {
            const body = JSON.parse((await readBody(req)) || '{}')
            const state = await this.putState(body)
            json(res, 200, { ok: true, state })
            return
          }

          if (method === 'GET' && segments.length === 1 && segments[0] === 'settings') {
            json(res, 200, { settings: await this.getSettings() })
            return
          }

          if (method === 'PUT' && segments.length === 1 && segments[0] === 'settings') {
            const body = JSON.parse((await readBody(req)) || '{}')
            const settings = await this.putSettings(body)
            json(res, 200, { ok: true, settings })
            return
          }

          if (method === 'POST' && segments.length === 1 && segments[0] === 'snapshot') {
            const body = JSON.parse((await readBody(req)) || '{}')
            const savedPath = await this.saveSnapshot(body?.dataUrl)
            json(res, 200, { ok: true, path: savedPath })
            return
          }

          if (segments[0] === 'tab' && segments.length === 2 && segments[1] !== '') {
            const tabId = segments[1]
            if (!isSafeKey(tabId)) {
              fail(res, 400, 'invalid tab id')
              return
            }
            if (method === 'GET') {
              const record = await this.getTabRecord(tabId)
              json(res, 200, { record: record ?? null })
              return
            }
            if (method === 'PUT') {
              const body = JSON.parse((await readBody(req)) || 'null')
              const record = await this.putTabRecord(tabId, body)
              json(res, 200, { ok: true, record })
              return
            }
            if (method === 'DELETE') {
              await this.deleteTabRecord(tabId)
              json(res, 200, { ok: true })
              return
            }
          }

          if (method === 'POST' && segments.length === 2 && segments[0] !== '' && segments[1] === 'transform') {
            const body = JSON.parse((await readBody(req)) || '{}')
            const text = await this.transform(segments[0], body?.record)
            json(res, 200, { text })
            return
          }

          fail(res, 404, 'unknown route')
        } catch (error) {
          fail(res, 400, error instanceof Error ? error.message : String(error))
        }
      },
    }
  }
}
