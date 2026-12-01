# Plaza — Architecture

## Overview

Plaza is a DSH **bundle**: a package whose `package.json` declares
`dsh.bundle.patch` and `dsh.client`. It has a real Host half (a `plaza` Service)
and a self-contained browser half. Dependent plugins extend it on both sides.

```
browser (client.js)                          Host process
┌──────────────────────────────────────┐    ┌──────────────────────────────────────┐
│ sidebar.panellist "plaza"            │    │ plaza Service                        │
│ main "plaza"                         │    │  ├─ provider registry                │
│   PlazaPage (React)                  │    │  │   registerProvider / transform    │
│   ├─ tab manager (add/close/rename)  │    │  ├─ storage unit ("plaza")           │
│   ├─ canvas (provider.canvas)        │    │  │   records / meta / state tables   │
│   ├─ editor (provider.editor)        │HTTP▶│  ├─ /api/plaza route (webServer)    │
│   ├─ snapshot (camera)               │    │  └─ snapshot writer (fs)             │
│   └─ settings (gear) page            │    └──────────────────────────────────────┘
│   plazaClient registry               │
└──────────────────────────────────────┘
```

The Host↔Client data path is a **plain HTTP route**, not a Typert Remote, because
a static (unbuilt) bundle cannot register a Remote namespace (see constraints).

## Components

### Host half — `index.js`

1. **`Plaza` Service** (`super(ctx, 'plaza')`, `static inject = ['storage',
   'webServer']`):
   - `registerProvider({ id, label, description, transform })` — dependent Host
     plugins call this; returns a disposer. `transform` is the abstract contract
     (data → LLM-readable corpora text), implemented by the dependent plugin.
   - `listProviders()` / `transform(id, data)` — registry reads.
   - `open()` — lazily opens the KV unit
     `{ name: 'plaza', version: 1, tables: ['records', 'meta', 'state'],
     hasGlobal: false }` on `ctx.storage.backend.get('json')`.
   - Tab manager: `getState()` (sanitizes + bootstraps the default tabs) and
     `putState(input)`; both persist under `state.tabs`.
   - Records: `getTabRecord` / `putTabRecord` / `deleteTabRecord`, keyed by
     tab id in `records`.
   - Settings: `getSettings()` / `putSettings(input)`, persisted under
     `state.settings` (`{ outputPath }`, default `$DSH_HOME/plaza-snapshots`).
   - `saveSnapshot(dataUrl)` — decodes a base64 image data URL and writes a
     `plaza-<timestamp>.png` under the configured output path (Node
     `fs/promises`).
   - `route()` — a `webServer` prefix route `/api/plaza` (auth `required`):
     - `GET /api/plaza` → `{ providers, state }`
     - `PUT /api/plaza/state` → persists the tab state
     - `GET|PUT|DELETE /api/plaza/tab/:tabId` → read/write/delete a tab record
     - `POST /api/plaza/:providerId/transform` → `{ text }`
     - `GET|PUT /api/plaza/settings` → read/write settings
     - `POST /api/plaza/snapshot` → save a snapshot `{ dataUrl }` → `{ path }`

### Browser half — `client.js`

2. **`plazaClient`** (published with `ctx.reflect.provide('plazaClient', api)`):
   - `register({ id, label, canvas, editor })` — dependent Client plugins call
     this; `canvas`/`editor` are React components receiving
     `{ record, status, onChange, plaza, providerId, registerCapture }`.
   - `subscribe`/`getSnapshot` — an observable snapshot of registered providers.
   - `getState`/`putState`, `getTab`/`putTab`/`deleteTab`, `transform`,
     `getSettings`/`putSettings`, `saveSnapshot` — `fetch` wrappers over the
     Host route. All mutating requests run through one promise chain so writes
     cannot interleave in the storage backend.
3. **`PlazaView`** (registered into `main`, key `plaza`) — owns `providers`
   (subscribed to `plazaClient`), the tab list + active tab id, the loaded
   `record`, the editor open/width, the view mode (`plaza` | `settings`), the
   settings, and the snapshot toast. It renders the header (title, tab manager,
   snapshot/settings/editor icons) and the body (canvas + editor, or the
   settings page).
4. **`Tab` / `EditorRename`** — the inline tab (double-click to rename) and the
   editor-head rename field; both persist the renamed label via `putState`.
5. **`SettingsPage` / `SettingField`** — driven by the module-level
   `SETTINGS_SCHEMA` array (sections of fields), so future settings are added as
   data, not markup.
6. **`PlazaErrorBoundary`** — wraps the view so a render error shows a message
   instead of a blank (abdicated) panel.
7. **Icons** — `PlazaIcon`, `PanelToggleIcon`, `AddTabIcon`, `SnapshotIcon`,
   `SettingsIcon` (inline SVG, theme-token/currentColor).
8. **Slots registered**:
   - `sidebar.panellist` — `id: 'plaza'`, `order: 9`, `label: 'Plaza'`.
   - `main` — `key: 'plaza'`.

## Data flow

```
dependent plugin (Client)                      dependent plugin (Host)
  plazaClient.register({ canvas, editor })       plaza.registerProvider({ transform })
  (optional) canvas registers capture()          └─ transform(data) → corpora text
        │
        ▼
PlazaView
  ├─ getState() ──▶ tabs + activeTabId (restored)
  ├─ getTab(id) ──▶ record
  ├─ canvas(record, onChange, registerCapture)
  ├─ editor(record, onChange)
  ├─ snapshot → capture() | canvas.toDataURL → saveSnapshot(dataUrl) ──▶ host writes PNG
  └─ settings → getSettings / putSettings
```

## DSH APIs used

| API | Use |
|---|---|
| `sidebar.panellist` slot | Registers the left-sidebar panel icon (`id: 'plaza'`, `order: 9`). |
| `main` slot | Registers the panel page (`key: 'plaza'`). |
| `ctx.storage.backend.get('json').kv.open(...)` | Cross-session persistence unit. |
| `ctx.webServer.register(route)` | The `/api/plaza` HTTP route (Host↔Client data). |
| `ctx.reflect.provide('plazaClient', api)` | Publishes the client registry to dependent plugins. |
| `ctx.effect(...)` | Registers all resources with cleanup disposers. |
| `node:fs/promises`, `node:path`, `node:os` | Snapshot writing and default-path resolution. |

## Service `inject`

- Host `index.js`: `['storage', 'webServer']`.
- Client `client.js`: `['slots']` (the `plazaClient` service is provided, not consumed).

## Extension points

- **New dependent plugin (Host):** `inject: ['plaza']`, call
  `ctx.plaza.registerProvider({ id, label, description, transform })`.
- **New dependent plugin (Client):** `inject: ['plazaClient']`, call
  `ctx.plazaClient.register({ id, label, canvas, editor })`; optionally register
  a `capture` function via the `registerCapture` prop for snapshot support.
- **New settings:** add a section/field to `SETTINGS_SCHEMA` in `client.js` and
  read/write it in the Host `getSettings`/`putSettings`.
- **New persistence shape:** add a table to the `UNIT` descriptor in `index.js`
  and expose it on the route.

## Constraints and their implications

- **No Typert Remote for a static bundle** → data crosses the Host↔Client
  boundary over a `webServer` HTTP route instead.
- **Keyed `main` slot crashes abdicate** → the page is wrapped in an error
  boundary.
- **Storage writes are not internally serialized** → the client serializes all
  mutating requests through one promise chain.
- **Static client module table** → only `require('react')`; all UI is
  `React.createElement` + theme tokens.
- **WebGL canvas capture** → providers register a `capture` function for a
  reliable screenshot; Plaza's generic fallback is `canvas.toDataURL` (works
  with `preserveDrawingBuffer: true`).
