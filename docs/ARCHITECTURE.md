# Plaza — Architecture

## Overview

Plaza is a DSH **bundle**: a package whose `package.json` declares
`dsh.bundle.patch` and `dsh.client`. It has a real Host half (a `plaza` Service)
and a self-contained browser half. Dependent plugins extend it on both sides.

```
browser (src/client.js)                          Host process
┌──────────────────────────────────────┐    ┌──────────────────────────────────────┐
│ main panel "plaza"                   │    │ plaza Service                        │
│   PlazaView                          │    │  ├─ provider registry                │
│   ├─ tab manager (add/close/rename)  │    │  │   registerProvider / transform    │
│   ├─ canvas (provider.canvas)        │    │  ├─ storage unit ("plaza")           │
│   ├─ editor (provider.editor)        │HTTP▶│  │   records / meta / state tables   │
│   ├─ snapshot (camera)               │    │  ├─ /api/plaza route (webServer)    │
│   ├─ settings (gear) page            │    │  └─ snapshot writer (fs)             │
│   ├─ plazaClient registry            │    └──────────────────────────────────────┘
│   └─ header tab strip + actions      │
│ sidebar.session.action HOC           │
│   "Open Plaza" → new browser tab     │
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
     `state.settings` (`{ workspace, outputPath, fontSize }`; default workspace
     `$DSH_HOME/plaza-workspace`, default snapshot directory
     `$DSH_HOME/plaza-snapshots`, default font size 13). `getWorkspace()` returns
     the current workspace for dependent Host plugins.
   - `createCardId()` — returns the next random `CD` + 8-digit Card id for
     Host-side dependent plugins. The Client equivalent is
     `plaza.cards.createId()`.
   - `saveSnapshot(dataUrl)` — decodes a base64 image data URL and writes a
     `plaza-<timestamp>.png` under the configured output path (Node
     `fs/promises`).
   - `saveConfig(input)` — writes a tab's configuration as pretty-printed JSON
     into the current Plaza workspace, records it as the tab's config pointer
     under `state.configPaths`, and refreshes `tabs.json`. There is no
     per-provider save directory.
   - `writeTabsJson()` — writes `$DSH_HOME/plaza-tabs.json`, the shared mirror
     of the Tab Manager state (active-tab pointer + one entry per open tab with
     its last config pointer). Called after every state/config change.
   - File-reference mount — `host/file-reference.js` wraps the mounted DSH
     `fileReferences` provider's `list` and appends candidates from the shared
     workspace. It offers the Plaza root for a bare query and lists exactly one
     directory level when the user drills into a path; it does not flatten
     nested files into the global search. Listings use absolute paths and
     remove duplicates when the Session workspace overlaps. The wrapper
     restores the provider method on unload.
   - `route()` — a `webServer` prefix route `/api/plaza` (auth `required`):
     - `GET /api/plaza` → `{ providers, state }`
     - `PUT /api/plaza/state` → persists the tab state
     - `GET|PUT|DELETE /api/plaza/tab/:tabId` → read/write/delete a tab record
     - `POST /api/plaza/:providerId/transform` → `{ text }`
     - `GET|PUT /api/plaza/settings` → read/write settings
     - `POST /api/plaza/snapshot` → save a snapshot `{ dataUrl }` → `{ path }`
     - `GET /api/plaza/config` → `{ defaultDir, workspace, tabsJsonPath }`
     - `POST /api/plaza/config` → save a configuration `{ config }` into the
       workspace → `{ path }`

### Browser half — `src/client.js`

The browser entry loads pure package-local chunks with `require.async`. The
Workbench card/album domain currently lives in `src/client.workbench.js`; the
entry injects Plaza's Card helpers and layout constants, then shares one domain
instance between the Workbench canvas and detail panel.
The chunk also exports `decodeWorkspaceText` for card-album JSON reads, because
DSH's browser Remote returns `workspaceFiles.readBytes(...).value.data` as a
`Blob` while the Host returns a `Uint8Array`.

2. **`plazaClient`** (published with `ctx.reflect.provide('plazaClient', api)`):
   - `register({ id, label, canvas, editor, openable, hideConfigSave })` — dependent Client
     plugins call this; `canvas`/`editor` are React components. `canvas`
     receives `{ record, status, onChange, plaza, providerId, tabId, sessionId,
     registerCapture, registerSerialize, registerOpenFile, registerPanelInset,
     onFocus, workspace }`; `editor` receives
     `{ record, status, onChange, plaza, providerId, sessionId, focusedId,
     detailLanguage, onDetailLanguageChange, workspace }`.
     `openable: true` enables the **Open** file picker in the Plaza header actions;
     `hideConfigSave: true` omits the Save configuration row from the editor
     head (used by providers such as KGV whose configuration is imported
     through Open). `workspace` is the current Plaza-level workspace setting;
     dependent views do not own or persist their own workspace path.
   - `subscribe`/`getSnapshot` — an observable snapshot of registered providers.
   - `cards` — the Card envelope API: `createId`, `create`, `normalize`,
     `hash`, `isCard`; `createCardId` is also exposed directly. Card ids follow
     `CD` + numeric serial (see `docs/CARD_MODEL.md`).
   - `shared` — reactive session-wide Card/entity registry:
     `register(sourceId, { providerId, tabId, cards, entities })`,
     `pruneTabs(tabIds)`, `getCard`, `getEntity`, `search`, `subscribe`,
     `getSnapshot`. See `docs/CARD_MODEL.md`.
   - `search` — the Plaza-owned shared search controller:
     `open({ anchor, onSelect })`, `close`, `subscribe`, `getSnapshot`.
  - `getState`/`putState`, `getTab`/`putTab`/`deleteTab`, `transform`,
     `getSettings`/`putSettings`, `saveSnapshot`, `getConfigInfo`/
     `saveConfig({ config })` —
     `fetch` wrappers over the Host route. All mutating requests run through one
     promise chain so writes cannot interleave in the storage backend.
3. **`PlazaView`** (mounted by the standalone `main` panel keyed `plaza`) — reads the tab list +
   active tab id from the shared tab store (item 12), owns `providers`
   (subscribed to `plazaClient`), the loaded `record`, the editor open/width,
   the view mode (`plaza` | `settings`), the
   settings, the focused node id, the Open dialog state, and the snapshot
   toast. It renders its own Plaza header (title, tab strip, and
   Open/Snapshot/Settings/editor actions) and the body (canvas + editor, the
   Open dialog, or the settings page). The editor head carries the
   **Save configuration** row
   (shared workspace path | **Save**), which calls the provider's
   registered `serialize` (or falls back to the record), merges common metadata
   (provider/tab ids, label, saved time, and the editor `open`/`width`
   settings), and POSTs it to `/api/plaza/config`; the Host writes it into the
   shared workspace. A provider can suppress this row with
   `hideConfigSave: true`; the head still renders with the provider label. The
   Plaza header action is the only fold/unfold control. When the
   editor is folded, a full-height right-edge
   rail remains and reopens it; the canvas wrapper always reserves that rail
   width (in both editor states) so the rail does not cover provider content
   and provider layouts do not reflow when the editor toggles. `PlazaView` is
   mounted only as the standalone Plaza main panel. It also projects
   `DSH Plaza | <active tab label>` (or `DSH Plaza` with no active tab) onto
   the browser tab title and follows tab switches and renames.
   The canvas wrapper also exposes the open editor panel's effective overlay
   width as `--dsw-plaza-editor-overlap` for providers that adapt their
   layout to the remaining visible space.
4. **`Tab` / `PlazaTabBar`** — the inline tab (double-click to rename, drag a
   label left/right to reorder against a before/after drop indicator). The tab
   bar is mounted in the standalone Plaza header; its operations go through the
   shared tab store, which persists via `putState`.
5. **`SettingsPage` / `SettingField`** — driven by the module-level
   `SETTINGS_SCHEMA` array (sections of fields), so future settings are added as
   data, not markup. Fields can declare `browse: true` to render a **Browse**
   control; the **Workspace** field uses it. The browse dialog is the shared
   `directory.browser.dialog` Factory rendered via `renderFactorySlot`
   (the same component as the chat-session workspace pane's directory
   browser), fed by the injected `uiWorkspace` service.
6. **`PlazaErrorBoundary`** — wraps the view so a render error shows a message
   instead of a blank (abdicated) panel.
7. **`PathBrowser`** — the previous in-panel directory picker, retained only
   as the fallback when the shared `directory.browser.dialog` Factory is
   unavailable.
8. **`FileOpenDialog`** — the **Open** modal in the Plaza header actions: directory browsing with
   `ls`, recursive filename search with a pruned `find | grep`, and a
   search input. It opens at the Plaza workspace and has a **Workspace** button
   beside Home/Up. Selecting a file calls the active canvas's registered
   `openFile` handler. `FileOpenDialog` is the only file-tree UI now; the
   editor panel no longer hosts one.
9. **Icons** — `PanelToggleIcon`, `AddTabIcon`, `SnapshotIcon`, `OpenIcon`,
   `OpenPlazaIcon`, `SettingsIcon` (inline SVG, theme-token/currentColor).
10. **Slots registered**:
   - `main` — keyed `plaza`, rendering the standalone `PlazaPage`.
   - `sidebar.session.action` — HOC id `plaza-open`, order `0`, adding the
     circular icon-only **Open Plaza** button beside the shell's New Session
     control. It opens the current page with `?plaza=1` in a new browser tab;
     when that page loads, the `main` registration selects `plaza` through
     `ctx.layout`.
   - `sidebar.brand.name` — priority `-100`, replacing the shell's product
     brand with **DSH Plaza** while the plugin is enabled.
   - No conversation background, View-row trailing, or chat-header utility
     slot is registered (the chat-session background was removed).
11. **Workbench Card boxes** — `InfiniteCanvasView` renders `record.images`
    (plain board images) and `record.cards` (Card objects). Opening a
    `cards.json` (via the **Open** dialog or drag/drop) reads the album
    through `workspaceFiles.readBytes(sessionId, { path }, ...)` (module cache
    `albumCache`), adds one
    `CardBox` per card at grid positions. Album JSON is decoded by the
    Workbench chunk's Blob-aware `decodeWorkspaceText` helper; image bytes are
    passed unchanged to the object-URL hook. Each Card has
    `metadata.cardType = "workbench-card"`, source/album fields in `metadata`,
    custom `data.layout`/`data.picture`/`data.caption`, and a `CD` id.
    Legacy boxes are migrated on read. `CardBox` draws the page image plus overlay rectangles
    derived from `text_blocks[].bbox_px` / `pictures[].bbox_px`; the `T` board
    toggle hides/shows them. Picture-card albums (`classification: "picture"`)
    render the crop as the card image and typically have no overlays; the
    footer is a disclosure button that expands/collapses `card.text`. Card
    boxes share the board's drag/select/delete handling with images. Each
    card's top margin shows `<caption> [pageN]` at the left and a `···` actions
    menu at the right; the menu portals to `document.body` so the card's
    transform and clipping cannot affect it, and offers copy ID/text and
    delete. Classification remains in the details panel. The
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
12. **Standalone browser tab and Tab store** — `createPlazaTabStore` is a
    module-level external store for the tab list, active-tab pointer, and boot
    flag. The circular icon-only **Open Plaza** button in
    `sidebar.session.action` opens the current page with `?plaza=1` in a new
    browser tab; that page's Plaza bootstrap selects the `main` panel keyed
    `plaza`. While that panel is active, `PlazaPage` marks the AppFrame
    frame/sidebar column and Plaza's stylesheet hides the left sidebar (and
    forces the frame grid to center-only), so the Plaza page has no left
    panel; the sidebar stays mounted and returns when another main panel is
    selected. Plaza's tab strip
    (including tabs contributed by dependent plugins such as KGV, Babylon, and
    Ontology Documents), its action buttons, canvas, editor, and settings all
    render inside that browser tab. The chat-session background, its View-row
    tab strip, chat-header utilities, Show/Hide chat toggle, Ctrl+Enter
    binding, and per-session hidden maps were removed. While the
    Plaza page is mounted, its browser tab title is owned by Plaza; the shell's
    `DocumentTitle` forces the product title for any global main panel, so
    Plaza watches for that overwrite and reasserts its title until the panel
    unmounts.
13. **Chat-shell brand and Workspaces title** — while the plugin is enabled,
    `PlazaBrandName` occupies `sidebar.brand.name` at priority `-100` and
    renders **DSH Plaza**, shadowing the official brand at priority `0` and
    the shell's local-build fallback. `installPlazaShellBranding` observes
    `ctx.layout.panelInfo` and projects `DSH Plaza | Workspaces` for the whole
    chat shell, including while a titled session or another global panel is
    open. It leaves the standalone Plaza page's title alone, and also leaves the
    `library` panel's title to `dsh-library` (`DSH Plaza | Library`). It watches
    `document.head` for the shell's `DocumentTitle` writes, restoring the last
    observed shell title when the plugin unloads.

## Card model, shared context, and search

`src/client.js` defines the Card envelope and the session-scoped shared registry
(full spec in `docs/CARD_MODEL.md`):

```
Workbench cards ─┐
KGD documents  ─┼─▶ plaza.shared.register(sourceId, { providerId, tabId, cards, entities })
KGV view nodes ─┘                         │
                                          ▼
                              plaza.shared.search(query, { kinds })
                                          │
                                          ▼
                              PlazaSearchPalette (Plaza-owned UI)
                                          │ onSelect(result)
                    ┌─────────────────────┼─────────────────────┐
                    ▼                     ▼                     ▼
                   KGD                  KGV                Workbench
             insert reference      overlay/select node    select board card
```

The registry is reactive and source-based. Registration is keyed by a stable
source id; hiding a tab does not unregister its data, so a KGV entity or
Workbench Card stays searchable in another view. Closing a tab prunes the
sources whose `tabId` is no longer in the open tab list.

The palette is rendered by `PlazaView` and opened through
`plaza.search.open({ anchor, onSelect })`. Dependent views keep the
`Ctrl+Enter` shortcut and supply only the result adapter. The shared search
index contains both entities and Cards; KGD documents are Cards with a `CD`
id stored in file frontmatter.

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
  ├─ save config → serialize() | record → saveConfig({ config }) ──▶ host writes workspace JSON + tabs.json
  └─ settings → getSettings / putSettings
```

## DSH APIs used

| API | Use |
|---|---|
| `main` keyed slot (`key: 'plaza'`) | Hosts the standalone Plaza page in the center column. |
| `sidebar.session.action` HOC slot | Adds the **Open Plaza** button beside New Session. |
| `sidebar.brand.name` single slot | Replaces the chat-shell product brand with **DSH Plaza** while enabled. |
| `ctx.layout.selectPanel('plaza')` | Selects Plaza in a tab opened with `?plaza=1`. |
| `ctx.layout.panelInfo` | Distinguishes the standalone Plaza page, whose own title must not be replaced, from the chat shell. |
| `ctx.storage.backend.get('json').kv.open(...)` | Cross-session persistence unit. |
| `ctx.webServer.register(route)` | The `/api/plaza` HTTP route (Host↔Client data). |
| `ctx.reflect.provide('plazaClient', api)` | Publishes the client registry to dependent plugins. |
| `ctx.effect(...)` | Registers all resources with cleanup disposers. |
| `node:fs/promises`, `node:path`, `node:os` | Snapshot writing and default-path resolution. |

## Service `inject`

- Host `index.js`: `['storage', 'webServer']`.
- Client `src/client.js`: `['slots', 'layout', 'remote',
  'remote:workspaceFiles', 'remote:terminal', 'sidebarRight', 'uiWorkspace']`
  (the
  `plazaClient` service is provided, not consumed).

## Extension points

- **New dependent plugin (Host):** `inject: ['plaza']`, call
  `ctx.plaza.registerProvider({ id, label, description, transform })`.
- **New dependent plugin (Client):** `inject: ['plazaClient']`, call
  `ctx.plazaClient.register({ id, label, canvas, editor })`; optionally register
  a `capture` function via the `registerCapture` prop for snapshot support, and
  a `serialize` function via the `registerSerialize` prop so the "Save
  configuration" button captures the plugin's full current state (not just the
  persisted record).
- **New settings:** add a section/field to `SETTINGS_SCHEMA` in `src/client.js` and
  read/write it in the Host `getSettings`/`putSettings`.
- **New Workbench domain logic:** add pure helpers to `src/client.workbench.js`
  (no React, no `require`, no dynamic `import()`), expose them through
  `createWorkbenchDomain` (or the chunk's module exports for byte helpers such
  as `decodeWorkspaceText`), and update the canvas/detail panel consumers in
  `src/client.js`. Touch `src/client.js` whenever the chunk changes.
- **New persistence shape:** add a table to the `UNIT` descriptor in `index.js`
  and expose it on the route.

## Constraints and their implications

- **No Typert Remote for a static bundle** → data crosses the Host↔Client
  boundary over a `webServer` HTTP route instead.
- **Keyed `main` slot crashes abdicate** → the page is wrapped in an error
  boundary.
- **Storage writes are not internally serialized** → the client serializes all
  mutating requests through one promise chain.
- **Static client module table** → only the shared platform modules
  (`require('react')` and `require('react-dom')` for the card action menu
  portals); all UI is `React.createElement` + theme tokens.
- **WebGL canvas capture** → providers register a `capture` function for a
  reliable screenshot; Plaza's generic fallback is `canvas.toDataURL` (works
  with `preserveDrawingBuffer: true`).
- **Browser `workspaceFiles.readBytes` returns a `Blob`** → decode text with
  the Workbench chunk's `decodeWorkspaceText` helper (or `Blob.text()`), and
  pass image bytes straight to `URL.createObjectURL`; `TextDecoder.decode`
  rejects a Blob.
