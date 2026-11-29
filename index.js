/**
 * dsh-plaza — Host half.
 *
 * A base service (`ctx.plaza`) that dependent plugins register data providers
 * into. It owns:
 *   - the provider registry, with the abstract `transform(data) -> corpora`
 *     contract that dependent plugins implement;
 *   - durable cross-session persistence of per-provider records/metadata
 *     through the shipped JSON storage backend (`ctx.storage`);
 *   - a small same-origin HTTP API (`/api/plaza`) that the browser half uses to
 *     read and write those records and to ask a provider for its corpora text.
 */
import { Service } from '@deepseek-ai/cordis'

/** One KV unit: one record per provider, plus provider metadata. */
const UNIT = { name: 'plaza', version: 1, tables: ['records', 'meta'], hasGlobal: false }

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
      if (size > 1024 * 1024) {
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

  async listRecords() {
    const snapshot = await (await this.open()).loadAll()
    return snapshot.tables.records ?? {}
  }

  async getRecord(providerId) {
    const snapshot = await (await this.open()).loadAll()
    return snapshot.tables.records?.[providerId]
  }

  async putRecord(providerId, record) {
    const unit = await this.open()
    await unit.putRecord('records', providerId, record)
    return record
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
            const [providers, records] = await Promise.all([this.listProviders(), this.listRecords()])
            json(res, 200, { providers, records })
            return
          }

          const [providerId, action] = segments
          if (providerId === undefined || providerId.length === 0) {
            fail(res, 404, 'missing provider id')
            return
          }

          if (method === 'GET' && action === undefined) {
            const record = await this.getRecord(providerId)
            json(res, 200, { record: record ?? null })
            return
          }

          if (method === 'PUT' && action === undefined) {
            const body = JSON.parse((await readBody(req)) || 'null')
            const record = await this.putRecord(providerId, body)
            json(res, 200, { ok: true, record })
            return
          }

          if (method === 'POST' && action === 'transform') {
            const body = JSON.parse((await readBody(req)) || '{}')
            const text = await this.transform(providerId, body?.record)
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
