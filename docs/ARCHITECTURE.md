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
   - `saveConfig(input)` — writes a tab's configuration as pretty-printed JSON
     (to a directory or a `*.json` file path), records it as the tab's config
     pointer under `state.configPaths`, and refreshes `tabs.json`.
   - `writeTabsJson()` — writes `$DSH_HOME/plaza-tabs.json`, the shared mirror
     of the Tab Manager state (active-tab pointer + one entry per open tab with
     its last config pointer). Called after every state/config change.
   - `route()` — a `webServer` prefix route `/api/plaza` (auth `required`):
     - `GET /api/plaza` → `{ providers, state }`
     - `PUT /api/plaza/state` → persists the tab state
     - `GET|PUT|DELETE /api/plaza/tab/:tabId` → read/write/delete a tab record
     - `POST /api/plaza/:providerId/transform` → `{ text }`
     - `GET|PUT /api/plaza/settings` → read/write settings
     - `POST /api/plaza/snapshot` → save a snapshot `{ dataUrl }` → `{ path }`
     - `GET /api/plaza/config` → `{ defaultDir, tabsJsonPath }`
     - `POST /api/plaza/config` → save a configuration `{ path, config }` → `{ path }`

### Browser half — `client.js`

2. **`plazaClient`** (published with `ctx.reflect.provide('plazaClient', api)`):
   - `register({ id, label, canvas, editor, openable })` — dependent Client
     plugins call this; `canvas`/`editor` are React components. `canvas`
     receives `{ record, status, onChange, plaza, providerId, registerCapture,
     registerSerialize, registerOpenFile, onFocus }`; `editor` receives
     `{ record, status, onChange, plaza, providerId, sessionId, focusedId,
     detailLanguage, onDetailLanguageChange }`.
     `openable: true` enables the top-bar **Open** file picker.
   - `subscribe`/`getSnapshot` — an observable snapshot of registered providers.
   - `getState`/`putState`, `getTab`/`putTab`/`deleteTab`, `transform`,
     `getSettings`/`putSettings`, `saveSnapshot`, `getConfigInfo`/`saveConfig` —
     `fetch` wrappers over the Host route. All mutating requests run through one
     promise chain so writes cannot interleave in the storage backend.
3. **`PlazaView`** (registered into `main`, key `plaza`) — owns `providers`
   (subscribed to `plazaClient`), the tab list + active tab id, the loaded
   `record`, the editor open/width, the view mode (`plaza` | `settings`), the
   settings, the focused node id, the Open dialog state, and the snapshot
   toast. It renders the header (title, tab manager, open/snapshot/settings/
   editor icons) and the body (canvas + editor, the Open dialog, or the
   settings page). The editor head carries the **Save configuration** row
   (`Input Box | Browse Path | Save Button`), which calls the provider's
   registered `serialize` (or falls back to the record), merges common metadata
   (provider/tab ids, label, saved time, and the editor `open`/`width`
   settings), and POSTs it to `/api/plaza/config`.
4. **`Tab`** — the inline tab (double-click to rename, drag a label left/right
   to reorder against a before/after drop indicator); both rename and reorder
   persist via `putState`.
5. **`SettingsPage` / `SettingField`** — driven by the module-level
   `SETTINGS_SCHEMA` array (sections of fields), so future settings are added as
   data, not markup.
6. **`PlazaErrorBoundary`** — wraps the view so a render error shows a message
   instead of a blank (abdicated) panel.
7. **`PathBrowser`** — an in-panel directory picker behind the **Browse** button
   that lists folders via the terminal-backed `ls` helper and fills the
   save-path input with the chosen folder.
8. **`FileOpenDialog`** — the top-bar **Open** modal: directory browsing with
   `ls`, recursive filename search with a pruned `find | grep`, and a
   search input. Selecting a file calls the active canvas's registered
   `openFile` handler. `FileOpenDialog` is the only file-tree UI now; the
   right-side editor no longer hosts one.
9. **Icons** — `PlazaIcon`, `PanelToggleIcon`, `AddTabIcon`, `SnapshotIcon`,
   `OpenIcon`, `SettingsIcon` (inline SVG, theme-token/currentColor).
10. **Slots registered**:
   - `sidebar.panellist` — `id: 'plaza'`, `order: 9`, `label: 'Plaza'`.
   - `main` — `key: 'plaza'`.
11. **Workbench card-model boxes** — `InfiniteCanvasView` renders `record.images`
    (plain board images) and `record.cards` (card-model boxes). Opening a
    `cards.json` (via the top-bar **Open** dialog or drag/drop) reads the album
    through `workspaceFiles.readBytes` (module cache `albumCache`), adds one
    `CardBox` per card at grid positions, and persists only
    `{ id, albumPath, cardId, page, classification, imagePath, imageWidth,
    imageHeight, x, y, scale }`. `CardBox` draws the page image plus overlay rectangles
    derived from `text_blocks[].bbox_px` / `pictures[].bbox_px`; the `T` board
    toggle hides/shows them. Picture-card albums (`classification: "picture"`)
    render the crop as the card image and typically have no overlays; the
    footer is a disclosure button that expands/collapses `card.text`. Card
    boxes share the board's drag/select/delete handling with images, and the
    provider's `serialize` returns `{ images, cards, view }`. The canvas
    registers `registerOpenFile` for the Open dialog and calls `onFocus` with
    the focused node id; the `PureRefDetails` editor panel (replacing the old
    file tree) shows the preview, a foldable **Metadata** section (all node
    fields), and the card text. The text area has a global language selector
    with exactly `en-US`, `zh-Hans`, `ja-JP`, and `es-ES` (default `en-US`)
    that follows the selected card; missing translations show the unavailable
    message. Card footers always show the original OCR text. Selection is
    a multi-select set (Shift/Ctrl/Cmd-click toggles, right-drag marquee selects
    intersecting nodes); dragging a selected node moves every selected node, and
    Delete/Backspace or the toolbar trash acts on the whole set. A pan on empty
    space preserves selection, while a click on empty space clears it.
12. **Conversation overlay** — `PlazaPage`'s `main` registration declares a
    session-scoped child slot `plaza.chat.conversation` and injects
    `retainSession` (`ctx.sessions.retain` with source `plaza`).
    `PlazaView` owns the chat visibility state, retains the selected
    `SessionReference`, and wraps the child slot in `SessionProvider`.
    `PlazaChatConversation` renders the shipped
    `renderFactorySlot('conversation.content', { variant: 'embedded', phase:
    'active', hero: false }, { slots: { views: PlazaChatViews } })`, so both the
    message scroll and the composer are the real DSH Conversation components.
    The whole chat surface is shown by a bottom-left composer toggle and is
    hidden by default. The message scroll paints over an opaque canvas overlay
    (`data-messages-collapsed="false"`). The **Session** selector and **Show
    scroll** / **Hide scroll** button render together above the composer; the
    scroll button sets `data-messages-collapsed`, hiding the transcript via CSS
    while keeping it mounted. A `ResizeObserver` publishes the composer height
    as a local CSS property so that bar stays at the composer's top-left.
    Hiding the composer hides the transcript, bar, and selector with it. A
    session change retains the next reference before swapping, keeping the
    overlay mounted and the selector focused.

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
  ├─ canvas(record, onChange, registerCapture, registerSerialize, registerOpenFile, onFocus)
  ├─ editor(record, onChange, focusedId, detailLanguage, onDetailLanguageChange)
  ├─ Open dialog ──▶ active canvas's openFile(path)
  ├─ snapshot → capture() | canvas.toDataURL → saveSnapshot(dataUrl) ──▶ host writes PNG
  ├─ save config → serialize() | record → saveConfig({ path, config }) ──▶ host writes JSON + tabs.json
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
  a `capture` function via the `registerCapture` prop for snapshot support, and
  a `serialize` function via the `registerSerialize` prop so the "Save
  configuration" button captures the plugin's full current state (not just the
  persisted record).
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
