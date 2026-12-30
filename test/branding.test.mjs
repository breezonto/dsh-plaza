/**
 * dsh-plaza branding — the chat shell adopts the Plaza brand while the plugin
 * is active, then hands both the sidebar label and the browser title back on
 * unload. Exercises the client entry with a minimal Cordis/DOM harness so the
 * slot occupant and title projection are tested without a browser.
 */
import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { join } from 'node:path'

const CLIENT_DIR = join(fileURLToPath(new URL('..', import.meta.url)), 'src')
const TITLE_EFFECT = 'plaza: chat-shell brand and browser title'

/** Load the client entry without a browser and return its plugin exports. */
function loadClient(document, MutationObserver) {
  const source = readFileSync(join(CLIENT_DIR, 'client.js'), 'utf8')
  let registration = null
  const window = {
    location: { search: '', href: 'http://localhost/' },
    __ModuleLoader__: {
      load(reg) { registration = reg },
    },
  }
  window.window = window
  const run = new Function('window', 'self', 'document', 'MutationObserver', source)
  run(window, window, document, MutationObserver)
  assert.ok(registration, 'client.js must register with the module loader')

  const reactStub = {
    Component: class extends Object {},
    Fragment: Symbol('Fragment'),
    createElement: (type, props, ...children) => ({ type, props: props ?? {}, children }),
  }
  const reactDomStub = {}
  const require = (specifier) => {
    if (specifier === 'react') return reactStub
    if (specifier === 'react-dom') return reactDomStub
    throw new Error(`unexpected require("${specifier}") at materialization`)
  }
  require.async = async () => { throw new Error('unexpected async chunk load') }
  require.asset = (reference) => reference
  return registration.factory(require)
}

/** Harness for the parts of the client and DSH services that branding touches. */
function createHarness() {
  let title = 'DSH Local Build'
  const observers = new Set()
  class TestMutationObserver {
    constructor(callback) { this.callback = callback }
    observe() { observers.add(this.callback) }
    disconnect() { observers.delete(this.callback) }
  }
  const document = {
    head: {},
    documentElement: { dataset: {} },
    get title() { return title },
    set title(value) { title = value },
  }
  let activePanelId = null
  const panelListeners = new Set()
  const registrations = []
  const effects = []
  const ctx = {
    remote: {},
    sidebarRight: {},
    reflect: { provide: () => () => {} },
    slots: {
      inject: (_name, factory) => factory(),
      register: (options, component) => {
        registrations.push({ options, component })
        return () => {}
      },
    },
    effect: (fn, label) => {
      const cleanup = fn()
      if (typeof cleanup === 'function') effects.push({ label, cleanup })
    },
    layout: {
      panelInfo: {
        getSnapshot: () => ({ activePanelId }),
        subscribe: (listener) => {
          panelListeners.add(listener)
          return () => { panelListeners.delete(listener) }
        },
      },
    },
    uiWorkspace: {},
  }
  const exports = loadClient(document, TestMutationObserver)
  exports.apply(ctx)

  return {
    exports,
    registrations,
    get title() { return document.title },
    setShellTitle(value) {
      document.title = value
      for (const callback of [...observers]) callback()
    },
    setPanel(id) {
      activePanelId = id
      for (const listener of [...panelListeners]) listener()
    },
    disposeTitleEffect() {
      const effect = effects.find(entry => entry.label === TITLE_EFFECT)
      assert.ok(effect, 'the title effect must be installed')
      effect.cleanup()
    },
  }
}

test('the sidebar brand slot shows DSH Plaza while the plugin is enabled', () => {
  const harness = createHarness()
  const brand = harness.registrations.find(entry => entry.options.name === 'sidebar.brand.name')
  assert.ok(brand, 'the client must register a sidebar brand-name occupant')
  assert.equal(brand.options.priority, -100)
  const rendered = brand.component()
  assert.equal(rendered.type, 'span')
  assert.deepEqual(rendered.children, ['DSH Plaza'])
})

test('a standalone Library tab owns its browser title', () => {
  const harness = createHarness()
  harness.setPanel('library')
  harness.setShellTitle('DSH Plaza | Library')
  assert.equal(harness.title, 'DSH Plaza | Library')

  harness.setShellTitle('Release checklist — DSH Local Build')
  assert.equal(harness.title, 'Release checklist — DSH Local Build')

  harness.setPanel(null)
  assert.equal(harness.title, 'DSH Plaza | Workspaces')
})

test('the chat shell browser title stays DSH Plaza | Workspaces', () => {
  const harness = createHarness()
  assert.equal(harness.title, 'DSH Plaza | Workspaces')

  harness.setShellTitle('Release checklist — DSH Local Build')
  assert.equal(harness.title, 'DSH Plaza | Workspaces')

  harness.setPanel('plugins')
  assert.equal(harness.title, 'DSH Plaza | Workspaces')

  harness.setPanel('plaza')
  harness.setShellTitle('DSH Plaza | Workbench')
  assert.equal(harness.title, 'DSH Plaza | Workbench')

  harness.setPanel(null)
  assert.equal(harness.title, 'DSH Plaza | Workspaces')
  harness.setShellTitle('Release checklist — DSH Local Build')
  assert.equal(harness.title, 'DSH Plaza | Workspaces')

  harness.disposeTitleEffect()
  assert.equal(harness.title, 'Release checklist — DSH Local Build')
})
