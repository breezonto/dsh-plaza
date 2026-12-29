import test from 'node:test'
import assert from 'node:assert/strict'
import { mkdtemp, mkdir, rm, symlink, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { mountPlazaFileReferences } from '../host/file-reference.js'

const signal = () => new AbortController().signal

async function fixture() {
  const root = await mkdtemp(join(tmpdir(), 'dsh-plaza-files-'))
  const session = join(root, 'session')
  const plaza = join(root, 'plaza-workspace')
  await mkdir(join(plaza, 'docs'), { recursive: true })
  await mkdir(join(plaza, '.hidden'), { recursive: true })
  await mkdir(join(plaza, 'node_modules', 'package'), { recursive: true })
  await mkdir(join(session, 'src'), { recursive: true })
  await writeFile(join(plaza, 'owl.md'), 'owl')
  await writeFile(join(plaza, 'docs', 'guide.md'), 'guide')
  await writeFile(join(plaza, '.hidden', 'secret.md'), 'secret')
  await writeFile(join(session, 'src', 'main.js'), 'main')
  await writeFile(join(session, 'own.md'), 'own')
  await symlink(plaza, join(plaza, 'link-out'))
  return {
    root,
    session,
    plaza,
    cleanup: () => rm(root, { recursive: true, force: true }),
  }
}

function provider() {
  return {
    async list(_agent, query) {
      return query === ''
        ? [{ path: 'own.md', kind: 'file' }, { path: 'src', kind: 'directory' }]
        : [{ path: 'own.md', kind: 'file' }]
    },
  }
}

test('empty queries keep Session candidates and add only the Plaza workspace folder', async () => {
  const f = await fixture()
  const source = provider()
  const mount = mountPlazaFileReferences({
    service: source,
    getWorkspace: () => f.plaza,
    getSessionCwd: () => f.session,
  })
  try {
    assert.deepEqual(await source.list({}, '', signal()), [
      { path: 'own.md', kind: 'file' },
      { path: 'src', kind: 'directory' },
      { path: f.plaza, kind: 'directory' },
    ])
  } finally {
    mount.dispose()
    await f.cleanup()
  }
})

test('bare queries do not expose Plaza files globally, while the root path and folder name identify the mount', async () => {
  const f = await fixture()
  const source = provider()
  const mount = mountPlazaFileReferences({
    service: source,
    getWorkspace: () => f.plaza,
    getSessionCwd: () => f.session,
  })
  try {
    assert.deepEqual(await source.list({}, 'owl', signal()), [{ path: 'own.md', kind: 'file' }])
    assert.deepEqual(await source.list({}, 'plaza-workspace', signal()), [
      { path: 'own.md', kind: 'file' },
      { path: f.plaza, kind: 'directory' },
    ])
    assert.deepEqual(await source.list({}, f.plaza, signal()), [
      { path: 'own.md', kind: 'file' },
      { path: f.plaza, kind: 'directory' },
    ])
  } finally {
    mount.dispose()
    await f.cleanup()
  }
})

test('directory queries list exactly one level with absolute Plaza paths', async () => {
  const f = await fixture()
  const source = provider()
  const mount = mountPlazaFileReferences({
    service: source,
    getWorkspace: () => f.plaza,
    getSessionCwd: () => f.session,
  })
  try {
    assert.deepEqual(await source.list({}, `${f.plaza}/`, signal()), [
      { path: 'own.md', kind: 'file' },
      { path: join(f.plaza, 'docs'), kind: 'directory' },
      { path: join(f.plaza, 'owl.md'), kind: 'file' },
    ])
    assert.deepEqual(await source.list({}, `${f.plaza}/docs/`, signal()), [
      { path: 'own.md', kind: 'file' },
      { path: join(f.plaza, 'docs', 'guide.md'), kind: 'file' },
    ])
    assert.deepEqual(await source.list({}, 'docs/', signal()), [
      { path: 'own.md', kind: 'file' },
      { path: join(f.plaza, 'docs', 'guide.md'), kind: 'file' },
    ])
  } finally {
    mount.dispose()
    await f.cleanup()
  }
})

test('hidden entries, excluded directories, symlinks, and outside paths are not exposed', async () => {
  const f = await fixture()
  const source = provider()
  const mount = mountPlazaFileReferences({
    service: source,
    getWorkspace: () => f.plaza,
    getSessionCwd: () => f.session,
  })
  try {
    assert.deepEqual(await source.list({}, 'secret', signal()), [{ path: 'own.md', kind: 'file' }])
    assert.deepEqual(await source.list({}, '.hidden/secret', signal()), [
      { path: 'own.md', kind: 'file' },
      { path: join(f.plaza, '.hidden', 'secret.md'), kind: 'file' },
    ])
    assert.deepEqual(await source.list({}, `${f.plaza}/node_modules/`, signal()), [{ path: 'own.md', kind: 'file' }])
    assert.deepEqual(await source.list({}, `${f.plaza}/link-out/`, signal()), [{ path: 'own.md', kind: 'file' }])
    assert.deepEqual(await source.list({}, `${f.plaza}/../`, signal()), [{ path: 'own.md', kind: 'file' }])
  } finally {
    mount.dispose()
    await f.cleanup()
  }
})

test('duplicates are removed when the two workspaces nest', async () => {
  const f = await fixture()
  const nestedSession = join(f.plaza, 'session')
  await mkdir(nestedSession)
  await writeFile(join(nestedSession, 'inside.md'), 'inside')
  let source = {
    async list() {
      return [{ path: 'inside.md', kind: 'file' }]
    },
  }
  let mount = mountPlazaFileReferences({
    service: source,
    getWorkspace: () => f.plaza,
    getSessionCwd: () => nestedSession,
  })
  try {
    assert.deepEqual(await source.list({}, '', signal()), [
      { path: 'inside.md', kind: 'file' },
      { path: f.plaza, kind: 'directory' },
    ])
    assert.deepEqual(await source.list({}, `${f.plaza}/`, signal()), [
      { path: 'inside.md', kind: 'file' },
      { path: join(f.plaza, 'docs'), kind: 'directory' },
      { path: join(f.plaza, 'owl.md'), kind: 'file' },
    ])
  } finally {
    mount.dispose()
  }
  source = {
    async list() {
      return [{ path: 'plaza-workspace', kind: 'directory' }]
    },
  }
  mount = mountPlazaFileReferences({
    service: source,
    getWorkspace: () => f.plaza,
    getSessionCwd: () => f.root,
  })
  try {
    assert.deepEqual(await source.list({}, '', signal()), [
      { path: 'plaza-workspace', kind: 'directory' },
    ])
  } finally {
    mount.dispose()
    await f.cleanup()
  }
})

test('a missing Plaza workspace and an unavailable Session cwd leave Session candidates intact', async () => {
  const f = await fixture()
  const source = provider()
  const mount = mountPlazaFileReferences({
    service: source,
    getWorkspace: () => join(f.root, 'missing'),
    getSessionCwd: () => {
      throw new Error('no cwd')
    },
  })
  try {
    assert.deepEqual(await source.list({}, '', signal()), [
      { path: 'own.md', kind: 'file' },
      { path: 'src', kind: 'directory' },
    ])
    assert.deepEqual(await source.list({}, 'own', signal()), [{ path: 'own.md', kind: 'file' }])
  } finally {
    mount.dispose()
    await f.cleanup()
  }
})

test('disposing the mount restores the original provider method', async () => {
  const f = await fixture()
  const source = provider()
  const original = source.list
  const mount = mountPlazaFileReferences({
    service: source,
    getWorkspace: () => f.plaza,
    getSessionCwd: () => f.session,
  })
  assert.notEqual(source.list, original)
  mount.dispose()
  assert.equal(source.list, original)
  assert.deepEqual(await source.list({}, '', signal()), [
    { path: 'own.md', kind: 'file' },
    { path: 'src', kind: 'directory' },
  ])
  await f.cleanup()
})

test('directory listings stay live without a cached global index', async () => {
  const f = await fixture()
  const source = provider()
  const mount = mountPlazaFileReferences({
    service: source,
    getWorkspace: () => f.plaza,
    getSessionCwd: () => {
      throw new Error('no cwd')
    },
  })
  try {
    await source.list({}, `${f.plaza}/`, signal())
    await writeFile(join(f.plaza, 'fresh.md'), 'fresh')
    assert.deepEqual(await source.list({}, `${f.plaza}/`, signal()), [
      { path: 'own.md', kind: 'file' },
      { path: join(f.plaza, 'docs'), kind: 'directory' },
      { path: join(f.plaza, 'owl.md'), kind: 'file' },
      { path: join(f.plaza, 'fresh.md'), kind: 'file' },
    ])
  } finally {
    mount.dispose()
    await f.cleanup()
  }
})
