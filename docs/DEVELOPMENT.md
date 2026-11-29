# Plaza — Development Guide

## Requirements

- DeepSeek Harness `^0.2.3-alpha.2`.
- A running DSH profile with the Web GUI (the plugin is a browser bundle).
- No build step: the bundle is plain JavaScript files.

## Install (local bundle)

1. Put this directory somewhere on disk.
2. In DSH: **Settings → Plugins → Add plugin**, choose this directory.
3. Or via the plugin manager: `install_bundle` with the directory as `target`.

## Debug loop (fast iteration)

The bundle is a local linked install, so file changes reload without a full
restart:

1. Edit `index.js`, `client.js`, `package.json`, locale files, or the patch.
2. Re-compose the plugin: `plugin_manager` `set_plugin`,
   `target: 'include:plaza'`, `enabled: true`. (`application: applied` is the
   authoritative signal.)
3. Verify registration live: `cordis_inspect` → `Slots.listSubTree`,
   `{ root: 'sidebar.panellist' }` (expect an `active` occupant with
   `id: 'plaza'`, `order: 9`) and `{ root: 'main' }` (expect an `active`
   `plaza` key).

If the browser page has not picked up the change, hard-refresh it (client HMR
only rebuilds while the dev watcher runs).

## Manual test checklist

1. Click **Plaza** in the left sidebar (between Corpora and Automation tasks).
2. With a dependent plugin installed (e.g. `dsh-babylon`), a **3D models** tab
   appears in the top bar and the canvas + editor render.
3. With no dependent plugin, the view shows the **No data providers** empty
   state.
4. Click the editor-toggle icon (top bar, right) — the editor folds/unfolds.
5. Drag the editor's left edge — the width changes (240–720 px clamp).
6. Edit a field in the editor — the change persists (`PUT /api/plaza/:id`), and
   the storage unit `$DSH_HOME/storages/plaza.json` updates.
7. Leave the Plaza view, open it again — the persisted record is reloaded.
8. Unauthenticated probe: `curl http://127.0.0.1:3080/api/plaza` returns 401
   (route exists, auth required).

## Making a plugin depend on Plaza

### Host half (data / transform / persistence)

```js
export const inject = ['plaza']

export function apply(ctx) {
  const dispose = ctx.plaza.registerProvider({
    id: 'my-plugin',
    label: 'My data',
    description: 'A data view contributed to Plaza.',
    transform(data) {
      return `My data summary: ${JSON.stringify(data)}` // LLM-readable corpora
    },
  })
  ctx.effect(() => dispose, 'my-plugin: plaza provider')
}
```

### Browser half (canvas + editor)

```js
window.__ModuleLoader__.load({
  id: '@local/my-plugin',
  factory(require) {
    const React = require('react')
    const h = React.createElement

    function MyCanvas({ record, status, onChange, plaza, providerId }) {
      return h('div', null, 'canvas preview of', record)
    }
    function MyEditor({ record, status, onChange, plaza, providerId }) {
      const data = record ?? {}
      return h('input', {
        value: data.name ?? '',
        onChange: (e) => onChange({ ...data, name: e.target.value }), // auto-persists
      })
    }

    return {
      inject: ['plazaClient'],
      apply(ctx) {
        ctx.plazaClient.register({ id: 'my-plugin', label: 'My data', canvas: MyCanvas, editor: MyEditor })
      },
    }
  },
})
```

And in `package.json`, add `"@local/dsh-plaza"` to `dsh.client.inject`.

## Coding rules

- The client half is a single `window.__ModuleLoader__.load` factory; keep
  everything inside it. Only `require('react')` is allowed.
- Register resources inside `apply`/the Service constructor via
  `ctx.effect(...)` and return disposers.
- Build all markup with `React.createElement` (no JSX) and the theme tokens
  (`var(--dsw-alias-*)`).
- The Host Service is the default export; do not mix a function `apply` with a
  default-export Service in the same file.
- Keep the `main` panel root at `height: 100%`/`flex: 1` so it fills the column.
- Wrap the page in an error boundary (a keyed `main` entry that throws blanks
  the whole panel).

## Useful verification facts

- `cordis_inspect` (Host) `Runtime.getVersion` → the running DSH version.
- `cordis_inspect` (Host) `Service.listService` → the service directory.
- `cordis_inspect` (Client) `Slots.listSubTree` → live slot occupants.
- `cordis_inspect` (Client) `Theme.listTokens` → theme token names.
- Storage unit on disk: `$DSH_HOME/storages/plaza.json`.
