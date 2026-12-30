/**
 * dsh-plaza Workbench chunk — DSH's browser Remote returns workspace file
 * bytes as a Blob, while Host-side and test callers may pass a Uint8Array.
 * The Workbench byte helper must decode both so card albums and images load.
 */
import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { join } from 'node:path'

const CHUNK = join(fileURLToPath(new URL('..', import.meta.url)), 'src', 'client.workbench.js')

/** Load the package-local pure chunk without a browser. */
function loadChunk() {
  const source = readFileSync(CHUNK, 'utf8')
  let registration = null
  const window = { console }
  window.window = window
  window.self = window
  window.__ModuleLoader__ = {
    load(reg) {
      if (registration !== null) throw new Error('client.workbench.js registered twice')
      registration = reg
    },
  }
  const run = new Function('window', 'self', source)
  run(window, window)
  assert.ok(registration, 'client.workbench.js must register with the module loader')
  const require = (specifier) => {
    throw new Error(`unexpected require("${specifier}") from the pure chunk`)
  }
  require.async = async (specifier) => {
    throw new Error(`unexpected require.async("${specifier}") from the pure chunk`)
  }
  require.asset = (reference) => reference
  return registration.factory(require)
}

const chunk = loadChunk()

test('decodeWorkspaceText decodes the browser Blob returned by readBytes', async () => {
  const json = '{"kind":"artbook-cards","cards":[]}'
  assert.equal(await chunk.decodeWorkspaceText(new Blob([json])), json)
})

test('decodeWorkspaceText decodes Host-style byte arrays', async () => {
  assert.equal(await chunk.decodeWorkspaceText(new TextEncoder().encode('café')), 'café')
  assert.equal(await chunk.decodeWorkspaceText(new Uint8Array()), '')
  assert.equal(await chunk.decodeWorkspaceText(null), '')
})

test('decodeWorkspaceText tolerates invalid UTF-8 without throwing', async () => {
  assert.equal(await chunk.decodeWorkspaceText(new Uint8Array([0xff, 0xfe])), '\ufffd\ufffd')
})
