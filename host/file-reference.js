/**
 * Mount the Plaza workspace into the Web composer's `@` file completion.
 *
 * DSH's `fileReferences` service has one provider and indexes only each
 * Session's working directory. Plaza wraps that provider's `list` so the
 * existing Session candidates stay unchanged while the shared Plaza workspace
 * is offered as one additional folder. The user descends through that folder
 * one directory level at a time (Tab/drill); Plaza does not flatten the tree
 * into the global file-name search.
 *
 * Plaza paths are absolute, so picking one names the same file after the
 * Session directory changes.
 */

import { lstat, readdir, stat } from 'node:fs/promises'
import { homedir } from 'node:os'
import { join, resolve } from 'node:path'

const DEFAULT_MAX_RESULTS = 20

/**
 * Directory basenames omitted from Plaza directory listings, matching DSH's
 * local file-reference provider.
 */
const EXCLUDED_DIRECTORIES = [
  '.git',
  'node_modules',
  'dist',
  'build',
  'out',
  'coverage',
  'target',
  '.next',
  '.nuxt',
  '.turbo',
  '.venv',
  '__pycache__',
  '.pytest_cache',
  '.mypy_cache',
  '.gradle',
]

function expandHome(value) {
  if (value === '~') return homedir()
  if (value.startsWith('~/') || value.startsWith('~\\')) return join(homedir(), value.slice(2))
  return value
}

function toSlash(value) {
  return value.replaceAll('\\', '/')
}

function isWindowsStylePath(value) {
  return /^[A-Za-z]:[/\\]/.test(value) || value.startsWith('\\\\')
}

function isAbsolutePath(value) {
  return value.startsWith('/') || isWindowsStylePath(value)
}

function stripTrailingSlashes(value) {
  const path = toSlash(value)
  if (path === '/' || path === '//' || /^[A-Za-z]:\/$/.test(path)) return path
  return path.replace(/\/+$/, '')
}

function normalizeAbsolute(value) {
  return stripTrailingSlashes(resolve(value))
}

function isCaselessRoot(path) {
  return /^[A-Za-z]:\//.test(path) || path.startsWith('//')
}

/**
 * Whether `child` is `parent` itself or a descendant, in absolute path
 * spelling. Windows-style drives and UNC roots compare case-insensitively.
 */
function isWithinOrEqual(parent, child) {
  const parentPath = stripTrailingSlashes(parent)
  const childPath = stripTrailingSlashes(child)
  const caseless = isCaselessRoot(parentPath)
  const left = caseless ? parentPath.toLowerCase() : parentPath
  const right = caseless ? childPath.toLowerCase() : childPath
  if (right === left) return true
  const prefix = left.endsWith('/') ? left : `${left}/`
  return right.startsWith(prefix)
}

/**
 * The `/`-separated path under `root`, or `undefined` when `path` is not
 * under that root.
 */
function relativeUnder(root, path) {
  const rootPath = stripTrailingSlashes(root)
  const target = stripTrailingSlashes(path)
  if (!isWithinOrEqual(rootPath, target)) return undefined
  if (target === rootPath) return ''
  const prefix = rootPath.endsWith('/') ? rootPath : `${rootPath}/`
  return target.slice(prefix.length)
}

function lastSegment(path) {
  const trimmed = stripTrailingSlashes(path)
  const slash = trimmed.lastIndexOf('/')
  return slash < 0 ? trimmed : trimmed.slice(slash + 1)
}

function resolveWorkspaceRoot(value) {
  if (typeof value !== 'string' || value.trim() === '') return undefined
  const expanded = expandHome(value.trim())
  if (!isAbsolutePath(expanded)) return undefined
  return normalizeAbsolute(expanded)
}

function toMentionPath(path) {
  return stripTrailingSlashes(toSlash(path))
}

function compareText(left, right) {
  return left < right ? -1 : left > right ? 1 : 0
}

function kindRank(kind) {
  return kind === 'directory' ? 0 : 1
}

function subsequenceScore(target, query) {
  let targetIndex = 0
  let gap = 0
  for (const character of query) {
    const found = target.indexOf(character, targetIndex)
    if (found < 0) return undefined
    gap += found - targetIndex
    targetIndex = found + 1
  }
  return Math.max(0, 100 - gap)
}

function scoreCandidate(text, query, kind) {
  if (query === '') return 0
  const path = text.toLowerCase()
  const name = path.slice(path.lastIndexOf('/') + 1)
  const needle = query.toLowerCase()
  const directoryBonus = kind === 'directory' ? 25 : 0
  if (name === needle) return 1_000 + directoryBonus
  if (name.startsWith(needle)) return 900 + directoryBonus
  if (name.includes(needle)) return 700 + directoryBonus
  if (path.includes(needle)) return 500 + directoryBonus
  const subsequence = subsequenceScore(path, needle)
  return subsequence === undefined ? undefined : 300 + subsequence + directoryBonus
}

function rankCandidates(candidates, query, limit) {
  const ranked = []
  for (const candidate of candidates) {
    const score = scoreCandidate(candidate.matchText, query, candidate.kind)
    if (score !== undefined) ranked.push({ candidate, score })
  }
  ranked.sort((left, right) =>
    right.score - left.score
    || kindRank(left.candidate.kind) - kindRank(right.candidate.kind)
    || left.candidate.sortText.length - right.candidate.sortText.length
    || compareText(left.candidate.sortText, right.candidate.sortText))
  return ranked.slice(0, limit).map(({ candidate }) => ({ path: candidate.path, kind: candidate.kind }))
}

function readDirectoryEntries(absolute, signal) {
  return readdir(absolute, { withFileTypes: true }).then(
    (entries) => {
      signal.throwIfAborted()
      return entries.sort((left, right) => compareText(left.name, right.name))
    },
    (error) => {
      signal.throwIfAborted()
      throw error
    },
  )
}

/**
 * Resolve one directory below `root`, refusing every symbolic-link segment in
 * the path just as DSH's local provider does.
 */
async function resolveDirectoryWithin(root, absolute, signal) {
  const relative = relativeUnder(root, absolute)
  if (relative === undefined) return undefined
  let current = root
  for (const segment of relative.split('/').filter(Boolean)) {
    signal.throwIfAborted()
    current = join(current, segment)
    let info
    try {
      info = await lstat(current)
    } catch {
      signal.throwIfAborted()
      return undefined
    }
    signal.throwIfAborted()
    if (info.isSymbolicLink() || !info.isDirectory()) return undefined
  }
  return current
}

/**
 * Directory-only completion for one Plaza workspace. A bare query offers the
 * workspace folder itself; path queries list exactly one directory level.
 * Nested files are never flattened into the global query.
 */
class PlazaDirectory {
  constructor(root, options = {}) {
    this.root = root
    this.maxResults = options.maxResults ?? DEFAULT_MAX_RESULTS
    this.excluded = new Set(options.excludedDirectories ?? EXCLUDED_DIRECTORIES)
  }

  async list(rawQuery, signal) {
    signal.throwIfAborted()
    const query = toSlash(rawQuery)
    const slash = query.lastIndexOf('/')
    if (query === '' || slash < 0) {
      const rootName = lastSegment(this.root)
      if (rootName === '') return []
      if (query !== '' && scoreCandidate(rootName, query, 'directory') === undefined) return []
      return [{ path: toMentionPath(this.root), kind: 'directory' }]
    }
    if (isAbsolutePath(query) && !query.endsWith('/') && normalizeAbsolute(query) === this.root) {
      return [{ path: toMentionPath(this.root), kind: 'directory' }]
    }
    return this.listDirectory(query, slash, signal)
  }

  async listDirectory(query, slash, signal) {
    const displayDirectory = query.slice(0, slash + 1)
    const fragment = query.slice(slash + 1)
    const absolute = isAbsolutePath(displayDirectory)
      ? normalizeAbsolute(displayDirectory)
      : normalizeAbsolute(resolve(this.root, displayDirectory === '' ? '.' : displayDirectory))
    const relative = relativeUnder(this.root, absolute)
    if (relative === undefined) return []
    if (relative.split('/').some((segment) => this.excluded.has(segment))) return []
    const directory = await resolveDirectoryWithin(this.root, absolute, signal)
    if (directory === undefined) return []
    const entries = await readDirectoryEntries(directory, signal)
    const candidates = []
    for (const entry of entries) {
      if (entry.name.startsWith('.') && !fragment.startsWith('.')) continue
      if (entry.isDirectory()) {
        if (this.excluded.has(entry.name)) continue
        candidates.push({
          path: toMentionPath(join(directory, entry.name)),
          kind: 'directory',
          matchText: entry.name,
          sortText: entry.name,
        })
      } else if (entry.isFile()) {
        candidates.push({
          path: toMentionPath(join(directory, entry.name)),
          kind: 'file',
          matchText: entry.name,
          sortText: entry.name,
        })
      }
    }
    return rankCandidates(candidates, fragment, this.maxResults)
  }
}

function candidateKey(candidatePath, cwd) {
  if (isAbsolutePath(candidatePath)) return normalizeAbsolute(candidatePath)
  if (cwd === undefined || cwd === '') return undefined
  return normalizeAbsolute(resolve(cwd, candidatePath))
}

/**
 * Wrap one `fileReferences` service. The wrapper appends the Plaza workspace
 * folder to the provider's own Session candidates and leaves the original
 * order intact. It is stateless beyond the active directory listing.
 */
export function mountPlazaFileReferences(options) {
  const {
    service,
    getWorkspace,
    getSessionCwd,
    logger,
    maxResults = DEFAULT_MAX_RESULTS,
  } = options
  if (service === null || typeof service !== 'object' || typeof service.list !== 'function') {
    throw new TypeError('plaza file references require a service with a list method')
  }
  const original = service.list
  const ownList = Object.getOwnPropertyDescriptor(service, 'list')
  let disposed = false

  const plazaCandidates = async (agent, query, signal) => {
    let workspace
    try {
      workspace = await getWorkspace()
    } catch (error) {
      if (signal.aborted) throw error
      logger?.warn?.(`plaza: could not read the workspace for file references: ${String(error)}`)
      return { cwd: undefined, candidates: [] }
    }
    const root = resolveWorkspaceRoot(workspace)
    if (root === undefined) return { cwd: undefined, candidates: [] }
    try {
      const info = await stat(root)
      if (!info.isDirectory()) return { cwd: undefined, candidates: [] }
    } catch {
      return { cwd: undefined, candidates: [] }
    }
    let cwd
    try {
      cwd = await getSessionCwd(agent, signal)
    } catch (error) {
      if (signal.aborted) throw error
      // The Session directory only removes duplicates; Plaza candidates remain useful without it.
    }
    const normalizedCwd = typeof cwd === 'string' && cwd !== '' ? normalizeAbsolute(cwd) : undefined
    if (normalizedCwd !== undefined && isWithinOrEqual(normalizedCwd, root)) {
      return { cwd: normalizedCwd, candidates: [] }
    }
    const directory = new PlazaDirectory(root, { maxResults })
    return { cwd: normalizedCwd, candidates: await directory.list(query, signal) }
  }

  const wrapped = async function list(agent, query, signal) {
    if (disposed) return original.call(service, agent, query, signal)
    const [baseResult, plazaResult] = await Promise.allSettled([
      original.call(service, agent, query, signal),
      plazaCandidates(agent, query, signal),
    ])
    if (baseResult.status === 'rejected') throw baseResult.reason
    const base = baseResult.value
    if (plazaResult.status === 'rejected') {
      if (signal.aborted) throw plazaResult.reason
      logger?.warn?.(`plaza: file-reference candidates failed: ${String(plazaResult.reason)}`)
      return base
    }
    const { cwd, candidates } = plazaResult.value
    const seen = new Set()
    for (const candidate of base) {
      const key = candidateKey(candidate.path, cwd)
      if (key !== undefined) seen.add(key)
    }
    const merged = [...base]
    for (const candidate of candidates) {
      if (cwd !== undefined && isWithinOrEqual(cwd, candidate.path)) continue
      const key = normalizeAbsolute(candidate.path)
      if (seen.has(key)) continue
      seen.add(key)
      merged.push(candidate)
    }
    return merged
  }

  service.list = wrapped

  return {
    dispose() {
      if (disposed) return
      disposed = true
      if (service.list === wrapped) {
        if (ownList === undefined) delete service.list
        else Object.defineProperty(service, 'list', ownList)
      }
    },
  }
}
