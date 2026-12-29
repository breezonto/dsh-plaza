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
import { Service, symbols } from '@deepseek-ai/cordis'
import { mkdir, writeFile } from 'node:fs/promises'
import { randomInt } from 'node:crypto'
import { dirname, join, resolve } from 'node:path'
import { homedir } from 'node:os'
import { mountPlazaFileReferences } from './host/file-reference.js'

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
const DEFAULT_FONT_SIZE = 13
const FONT_SIZE_MIN = 10
const FONT_SIZE_MAX = 18
const clampFontSize = (value) => Math.min(FONT_SIZE_MAX, Math.max(FONT_SIZE_MIN, Math.round(value)))
const readFontSize = (value) => {
  if (value === null || value === undefined || value === '') return null
  const parsed = Number(value)
  return Number.isFinite(parsed) ? clampFontSize(parsed) : null
}
const CARD_ID_DIGITS = 8
const CARD_ID_SERIAL_LIMIT = 10 ** CARD_ID_DIGITS

/**
 * The built-in "Workbench" data view. Its tab carries `providerId: 'canvas'`, so
 * the Host must also know this provider id — otherwise `sanitizeTab` (which
 * validates tab `providerId`s against the Host provider registry) drops every
 * Workbench tab and `getState` re-persists the loss across sessions.
 */
const CANVAS_PROVIDER_ID = 'canvas'

/** One-time migration marker for tabs persisted under the former "PureRef" label. */
const LEGACY_LABEL_MIGRATION = 'workbench-label-v1'

/** The Workbench board's `transform(data) -> corpora` summary (images and card boxes). */
function canvasTransform(record) {
  const data = record ?? {}
  const images = Array.isArray(data.images) ? data.images : []
  const names = images
    .map((img) => (img !== null && typeof img === 'object' && typeof img.name === 'string' && img.name !== ''
      ? img.name
      : (img !== null && typeof img === 'object' && typeof img.path === 'string' ? img.path : '')))
    .filter((name) => name !== '')
  const cards = Array.isArray(data.cards) ? data.cards : []
  const cardNames = cards
    .map((card) => {
      if (card === null || typeof card !== 'object' || typeof card.cardId !== 'string' || card.cardId === '') return ''
      return typeof card.albumPath === 'string' && card.albumPath !== ''
        ? `${card.cardId} (${card.albumPath})`
        : card.cardId
    })
    .filter((name) => name !== '')
  if (names.length === 0 && cardNames.length === 0) return 'Workbench board (no images or cards)'
  const parts = []
  if (names.length > 0) parts.push(`${names.length} image(s)`)
  if (cardNames.length > 0) parts.push(`${cardNames.length} card(s)`)
  return `Workbench board with ${parts.join(' and ')}:\n${[...names, ...cardNames].join('\n')}`
}

/**
 * Migrate a tab label persisted while the built-in canvas provider was called
 * "PureRef". Only exact auto-generated labels are migrated, so a user's custom
 * tab name is preserved. Applied once via LEGACY_LABEL_MIGRATION, so a later
 * user-chosen "PureRef" name is not rewritten again.
 */
function migrateLegacyLabel(providerId, label) {
  if (providerId !== CANVAS_PROVIDER_ID || typeof label !== 'string') return label
  const match = /^PureRef( \d+)?$/.exec(label)
  return match === null ? label : `Workbench${match[1] ?? ''}`
}

/** Where snapshots land unless the user configures another directory. */
function defaultOutputPath() {
  const home = process.env.DSH_HOME || join(homedir(), '.dsh')
  return join(home, 'plaza-snapshots')
}

/** Shared data workspace for Plaza and its dependent views. */
function defaultWorkspacePath() {
  const home = process.env.DSH_HOME || join(homedir(), '.dsh')
  return join(home, 'plaza-workspace')
}

/** The shared `tabs.json` mirroring the Tab Manager state. */
function tabsJsonPath() {
  const home = process.env.DSH_HOME || join(homedir(), '.dsh')
  return join(home, 'plaza-tabs.json')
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
    // The built-in Workbench view must exist on the Host side too (see
    // `CANVAS_PROVIDER_ID`): `sanitizeTab` validates tab `providerId`s against
    // this registry, so without this the Workbench tab is dropped on every
    // getState/putState round-trip and the loss is then persisted.
    this.registerProvider({
      id: CANVAS_PROVIDER_ID,
      label: 'Workbench',
      description: 'A PureRef-style infinite pan/zoom board for reviewing images.',
      transform: canvasTransform,
    })
    ctx.effect(() => ctx.webServer.register(this.route()), 'plaza: http route')
    ctx.effect(() => () => {
      if (this.unit !== null) void this.unit.then((unit) => unit.close())
    }, 'plaza: close storage unit')
    ctx.inject(['fileReferences'], (scope) => {
      const offered = scope.fileReferences
      const service = offered[symbols.original] ?? offered
      const mount = mountPlazaFileReferences({
        service,
        getWorkspace: () => this.getWorkspace(),
        getSessionCwd: async (agent, signal) => {
          const workingDirectory = scope.get('workingDirectory')
          if (workingDirectory !== undefined) return workingDirectory.ensure(agent, signal)
          return agent?.session?.header?.cwd
        },
        logger: ctx.logger,
      })
      scope.effect(() => () => mount.dispose(), 'plaza: mount file references')
    })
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
  sanitizeTab(tab, byId, migrateLabels = false) {
    if (tab === null || typeof tab !== 'object') return null
    if (typeof tab.id !== 'string' || typeof tab.providerId !== 'string') return null
    if (!isSafeKey(tab.id)) return null
    const provider = byId.get(tab.providerId)
    if (provider === undefined) return null
    const label = typeof tab.label === 'string' && tab.label !== '' ? tab.label : provider.label
    return {
      id: tab.id,
      providerId: tab.providerId,
      label: migrateLabels ? migrateLegacyLabel(tab.providerId, label) : label,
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
    const migrations = snapshot.tables.state?.migrations
    const labelsMigrated = migrations !== null && typeof migrations === 'object'
      && migrations[LEGACY_LABEL_MIGRATION] === true
    const providers = this.listProviders()
    const byId = new Map(providers.map((provider) => [provider.id, provider]))
    const seen = new Set()
    const tabs = []

    if (saved !== null && typeof saved === 'object' && Array.isArray(saved.tabs)) {
      for (const tab of saved.tabs) {
        const clean = this.sanitizeTab(tab, byId, !labelsMigrated)
        if (clean === null || seen.has(clean.id)) continue
        seen.add(clean.id)
        tabs.push(clean)
      }
    }

    let activeTabId = null
    if (tabs.length > 0) {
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
    if (!labelsMigrated) {
      await unit.putRecord('state', 'migrations', {
        ...(migrations !== null && typeof migrations === 'object' ? migrations : {}),
        [LEGACY_LABEL_MIGRATION]: true,
      })
    }
    await this.writeTabsJson().catch((error) => this.ctx.logger.warn(`plaza: could not write tabs.json: ${String(error)}`))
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
    await this.writeTabsJson().catch((error) => this.ctx.logger.warn(`plaza: could not write tabs.json: ${String(error)}`))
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
    const workspace = saved !== null && typeof saved.workspace === 'string' && saved.workspace.trim() !== ''
      ? saved.workspace.trim()
      : defaultWorkspacePath()
    const outputPath = saved !== null && typeof saved.outputPath === 'string' && saved.outputPath.trim() !== ''
      ? saved.outputPath.trim()
      : defaultOutputPath()
    const fontSize = readFontSize(saved?.fontSize) ?? DEFAULT_FONT_SIZE
    return { workspace, outputPath, fontSize }
  }

  /** The current Plaza workspace path inherited by dependent views. */
  async getWorkspace() {
    return (await this.getSettings()).workspace
  }

  /**
   * Generate a random Card identifier in the Plaza convention (CD + serial).
   * Client plugins use the same interface through `plaza.cards.createId()`.
   */
  createCardId() {
    return `CD${String(randomInt(0, CARD_ID_SERIAL_LIMIT)).padStart(CARD_ID_DIGITS, '0')}`
  }

  async putSettings(input) {
    const rawWorkspace = input !== null && typeof input === 'object' && typeof input.workspace === 'string'
      ? input.workspace.trim()
      : ''
    const rawOutput = input !== null && typeof input === 'object' && typeof input.outputPath === 'string'
      ? input.outputPath.trim()
      : ''
    const fontSize = readFontSize(input !== null && typeof input === 'object' ? input.fontSize : undefined)
      ?? DEFAULT_FONT_SIZE
    const settings = {
      workspace: rawWorkspace === '' ? defaultWorkspacePath() : rawWorkspace,
      outputPath: rawOutput === '' ? defaultOutputPath() : rawOutput,
      fontSize,
    }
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

  /**
   * Write the shared `tabs.json` mirroring the current Tab Manager state. It
   * records the active-tab pointer and one entry per open tab, each carrying a
   * pointer to the tab's last saved configuration (when one was saved), so the
   * open-tabs state stays observable and stable across service re-launch and
   * page reload. Plaza owns this file; dependent plugins never write it.
   */
  async writeTabsJson() {
    const unit = await this.open()
    const snapshot = await unit.loadAll()
    const state = snapshot.tables.state?.tabs ?? null
    const configPaths = snapshot.tables.state?.configPaths ?? null
    const tabs = []
    if (state !== null && typeof state === 'object' && Array.isArray(state.tabs)) {
      for (const tab of state.tabs) {
        if (tab === null || typeof tab !== 'object' || typeof tab.id !== 'string') continue
        const pointer = configPaths !== null && typeof configPaths === 'object' && typeof configPaths[tab.id] === 'string'
          ? configPaths[tab.id]
          : null
        tabs.push({ id: tab.id, providerId: tab.providerId, label: tab.label, config: pointer })
      }
    }
    const doc = {
      activeTabId: state !== null && typeof state === 'object' && typeof state.activeTabId === 'string' ? state.activeTabId : null,
      tabs,
      updatedAt: new Date().toISOString(),
    }
    await writeFile(tabsJsonPath(), `${JSON.stringify(doc, null, 2)}\n`)
    return tabsJsonPath()
  }

  /**
   * Save a tab's configuration as a JSON file. `input.config` is the (already
   * merged by the client) configuration object. The file is always written to
   * the current Plaza workspace; dependent views do not own configuration
   * directories. Writes the file, records it as the tab's config pointer (so
   * `tabs.json` keeps pointing at it), and refreshes `tabs.json`. Returns the
   * written file path.
   */
  async saveConfig(input) {
    const config = input !== null && typeof input === 'object' ? input.config : null
    if (config === null || typeof config !== 'object') throw new Error('plaza: a configuration object is required')
    const target = await this.getWorkspace()
    const tabId = typeof config.tabId === 'string' && isSafeKey(config.tabId) ? config.tabId : null
    const stamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\..+$/, '').replace('T', '-')
    const base = tabId !== null ? `plaza-config-${tabId}` : 'plaza-config'
    const filePath = target.endsWith('.json') ? resolve(target) : join(resolve(target), `${base}-${stamp}.json`)
    await mkdir(dirname(filePath), { recursive: true })
    await writeFile(filePath, `${JSON.stringify(config, null, 2)}\n`)
    if (tabId !== null) {
      const unit = await this.open()
      const snapshot = await unit.loadAll()
      const current = snapshot.tables.state?.configPaths ?? null
      const next = current !== null && typeof current === 'object' ? { ...current } : {}
      next[tabId] = filePath
      await unit.putRecord('state', 'configPaths', next)
    }
    await this.writeTabsJson().catch((error) => this.ctx.logger.warn(`plaza: could not write tabs.json: ${String(error)}`))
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

          if (method === 'GET' && segments.length === 1 && segments[0] === 'config') {
            const workspace = await this.getWorkspace()
            json(res, 200, {
              defaultDir: workspace,
              workspace,
              tabsJsonPath: tabsJsonPath(),
            })
            return
          }

          if (method === 'POST' && segments.length === 1 && segments[0] === 'config') {
            const body = JSON.parse((await readBody(req)) || '{}')
            const savedPath = await this.saveConfig(body)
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
