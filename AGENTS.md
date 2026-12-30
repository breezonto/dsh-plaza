# AGENTS.md

> Shared context for AI agents and any base model working on this repository.
> Read this first; the files in `docs/` hold the full details. Use the shared
> vocabulary in [`docs/TERMINOLOGY.md`](docs/TERMINOLOGY.md) in every document.

## What this is

**Plaza** (`@local/dsh-plaza`) is a DeepSeek Harness (DSH) **base plugin** — the
external data router and previewer that other plugins register into. It
renders as a full-width standalone **Plaza** main panel in its own browser tab
(the left sidebar is hidden there), opened by the circular icon-only **Open
Plaza** button beside **New Session**. The tab shows a **tab strip**
of Plaza data views, a **canvas** for previewing and inspecting data, a
**foldable, resizable editor panel**, a **snapshot** (camera) button, a
**settings** (gear) button with an in-viewport settings page, and a
**built-in "Workbench" data view** (a PureRef-style pan/zoom board; an **Open**
button in the Plaza header opens a searchable file picker, and the right-side
editor is the selected-node detail panel). Dependent
plugins (`dsh-babylon`, `dsh-kgd`, `dsh-kgv`) register more data views; Plaza
persists tabs, records, metadata, and settings across sessions, and starts with no
tab auto-opened. Plaza does not render behind the chat session or add a
left-sidebar panel entry; the standalone main panel is its surface.

## Critical DSH constraints (do not re-learn these the hard way)

1. **Standalone Plaza surface, no chat-session background.** Plaza registers a
   keyed `main` panel (`key: 'plaza'`) and a `sidebar.session.action` HOC
   occupant (`id: 'plaza-open'`) for the **Open Plaza** button. It does not
   register `sidebar.panellist`, `conversation.hero.frame`,
   `conversation.session.header.views.trailing`, or
   `conversation.session.header.utilities`. The Open Plaza button opens the
   current page with `?plaza=1` in a new browser tab, and the Plaza plugin
   selects its main panel through `ctx.layout.selectPanel('plaza')` on that
   page.
2. **Client plugins share services with `ctx.reflect.provide`, not
   `ctx.provide`.** The base plugin publishes the client registry with
   `ctx.reflect.provide('plazaClient', api)` (wrapped in `ctx.effect`); a
   dependent plugin declares `inject: ['plazaClient']` and reads
   `ctx.plazaClient`. `ctx.provide` only reaches the plugin's own subtree.
3. **A static bundle's client half may only require the shared platform
   modules** (`react`, and `react-dom` for the header portal). It cannot import
   `@deepseek-ai/dsh-*`, use
   `host.call`/`harness.handle`, or register a Typert Remote without build
   tooling. This is why Plaza's Host↔Client data path is a plain `webServer`
   HTTP route (`/api/plaza`), not a Remote namespace.
4. **`webServer.register` routes are authenticated by default** (`auth`
   defaults to `'required'`). The browser's same-origin `fetch('/api/plaza')`
   carries the session cookie; an unauthenticated request returns 401. Do not
   set `auth: 'anonymous'` for a data route.
5. **Cross-session persistence = the shipped storage backend.** Open a KV unit
   with `ctx.storage.backend.get('json').kv.open({ name, version, tables,
   hasGlobal })` (inject `['storage']`). The JSON backend's root is
   `dshHomePath('storages')`, so the unit lives at `$DSH_HOME/storages/plaza.json`.
   Writes are durable (`putRecord`); write ordering is the caller's responsibility.
6. **A keyed slot entry that throws during render abdicates** (retires from its
   cell), leaving a blank panel. Wrap Plaza views in a React error boundary.
7. **Browser canvas capture.** WebGL canvases return a blank `toDataURL` unless
   the engine sets `preserveDrawingBuffer: true`, and sigma.js uses several
   layered canvases. Providers can register a `capture` function (see the
   cheatsheet) for a reliable screenshot; Plaza falls back to the first
   `<canvas>` otherwise.
8. **The Open file picker lists/searches files via a terminal shell.** There
    is no client API that lists arbitrary folders, so `FileOpenDialog` runs
     `ls -1p --color=never` and a pruned `find | grep` through
    `ctx.remote.terminal`, and reads bytes through
    `ctx.remote.workspaceFiles.readBytes(sessionId, { path }, {}, signal)`.
    In the browser, `readBytes(...).value.data` is a `Blob` (the Host side is a
    `Uint8Array`), so decode text through the Workbench chunk's
    `decodeWorkspaceText` helper (or `Blob.text()`) and never call
    `TextDecoder.decode(value.data)`, which throws for a Blob. Image/card
    consumers pass the raw bytes straight to the object-URL hook.
    Both need the
    `dsh.client.inject` deps `@deepseek-ai/dsh-api-remotes`,
    `@deepseek-ai/dsh-api-workspace-files`,
    `@deepseek-ai/dsh-api-terminal-controller`,
    `@deepseek-ai/dsh-client-ui-sidebar-right`, and the client `inject` keys
    `remote`, `remote:workspaceFiles`, `remote:terminal`, `sidebarRight`.
    The settings workspace **Browse** uses a different source: the shared
    `directory.browser.dialog` Factory with `ctx.uiWorkspace.listDirectory` /
    `createDirectory`, so the client also injects `uiWorkspace` and the
    manifest declares `@deepseek-ai/dsh-client-ui-workspace`.
9. **Opening Plaza in a browser tab.** The `sidebar.session.action` HOC owner
   props are `{ wide }`; the occupant must render `children` (the shell's New
   Session control) once and then the **Open Plaza** control in the same flex
   row. The control has no visible caption: it is a circular icon-only button
   in both the expanded and collapsed rail (the title/aria-label stays
   **Open Plaza**). It opens `new URL(window.location.href)` with `?plaza=1`
   added via `window.open(..., '_blank', 'noopener,noreferrer')`; preserving
   the current query is important for remote-connection tokens. On page load,
   the plugin checks the query and calls `ctx.layout.selectPanel('plaza')`
   after registering the `main` panel. No DSH core change is required for this
   flow; the `feat/backgroud-plaza` branch only carries the older Conversation
   extension points (now unused by Plaza).
10. **The Plaza page has no left panel.** While the active main panel is
    `plaza`, the plugin sets `html[data-plaza-surface]` and marks the AppFrame
    frame/sidebar column wrappers (`data-plaza-frame`,
    `data-plaza-sidebar-col`) from `PlazaPage`'s layout effect. Plaza's
    stylesheet then hides the sidebar column, the sidebar drawer mask, the
    shell-leading seat, the sidebar drag handle, and forces the frame grid to
    `0px minmax(0px, 1fr) 0px`. The sidebar stays mounted (no state loss) and
    returns when Plaza is no longer the active panel. The attribute/marks are
    scoped to the Plaza surface, so the chat tab keeps its normal left sidebar.
11. **Browser tab title and chat-shell brand.** The shell's `DocumentTitle` sets
    the product title while any global `main` panel is selected, and exposes no
    slot for a panel or product title. While `dsh-plaza` is enabled on the chat
    shell, `PlazaBrandName` occupies `sidebar.brand.name` at priority `-100`,
    shadowing the official brand at priority `0` (and the local-build fallback)
    with **DSH Plaza**. `installPlazaShellBranding` projects
    `DSH Plaza | Workspaces` for the whole chat shell, regardless of the open
    session or global panel. It watches `document.head` for the shell
    overwriting the title and restores the observed shell title on unload. The
    helper leaves the standalone page title alone while the `plaza` panel is
    active, and leaves the `library` panel's title to `dsh-library`
    (`DSH Plaza | Library`).
    While `PlazaPage` is mounted, Plaza projects
    `DSH Plaza | <active tab label>` (or `DSH Plaza` when no tab is active)
    onto `document.title`, watches `document.head` for the shell overwriting
    it on panel transitions, and restores the observed shell title when it
    leaves. The title follows tab switches and renames; settings keeps the
    active tab's label.

## Where things live

| File | Purpose |
|---|---|
| `index.js` | Host half: the `Plaza` service (provider registry, storage unit, `/api/plaza` HTTP route, snapshot writer). |
| `host/file-reference.js` | Host-side file-reference mount: appends Plaza workspace candidates to DSH's `@` file completion. |
| `src/client.js` | Browser half: `plazaClient` registry, the standalone Plaza main panel, Open Plaza sidebar action, tab strip and header actions (tab manager, canvas/editor, snapshot, settings), and the chat-shell brand and Workspaces browser title. |
| `src/client.workbench.js` | Package-local chunk: pure Workbench card/album layout, migration, import-preparation, and Blob-aware workspace byte-decoding logic. Loaded lazily by `src/client.js`. |
| `cordis.patch.yml` | Loader patch that inserts the `plaza` row. |
| `package.json` | Manifest (`dsh.bundle.patch` + `dsh.client` + `engines.dsh`). |
| `locale/*.json` | Display metadata (`meta.title` / `meta.description`). |
| `icon.svg` | Plugin icon. |
| `docs/ARCHITECTURE.md` | Components, data flow, extension points. |
| `docs/CARD_MODEL.md` | Card envelope, CD ids, shared context/search, external-reconciliation TODO, future KGV semantic view. |
| `docs/DEVELOPMENT.md` | Setup, debug loop, dependent-plugin recipe. |
| `docs/TERMINOLOGY.md` | Shared vocabulary and documentation conventions for Plaza and its dependent plugins. |
| `docs/requirements/REQ-0.md` | The sole current requirements, constraints, and roadmap record. |
| `docs/WIKI.md` | FAQ, troubleshooting, glossary. |
| `../SKILL.md` | Orchestration and installation guide for the Plaza plugin family. |

## Storage schema (`$DSH_HOME/storages/plaza.json`)

- `records` — one record per **tab**, keyed by tab id (the first tab of a
  provider reuses the provider id, so legacy records keep binding).
- `meta` — provider metadata, keyed by provider id.
- `state` — the tab-manager state (`tabs`, `activeTabId` under key `tabs`) and
  the settings (`{ workspace, outputPath, fontSize }` under key `settings`),
  and per-tab config pointers (`{ [tabId]: filePath }` under key `configPaths`).

Plaza also maintains `$DSH_HOME/plaza-tabs.json`, a common JSON mirror of the
tab state (active-tab pointer + one entry per open tab with its last config
pointer), rewritten on every state/config change.

## Extension cheatsheet

- **Built-in data view:** the `canvas` provider (`Workbench`, id `canvas`)
  is registered first in `apply`, so it is the default `+` entry; its `canvas`
  is `InfiniteCanvasView` (pan/zoom board) and its `editor` is
  `PureRefDetails` (the selected-node detail panel). `openable: true` enables
  the **Open** file picker in the Plaza header actions. Its record shape is
  `{ images, cards, view }` (`cards` holds card-model album boxes; a legacy
  `{ selectedPath }` still hydrates an image).
- **Card-model albums:** opening (**Open** or drop) a card-model JSON (`kind:
  "artbook-cards"`, see `/home/breezonto/workspace/ocr/docs/CARD_MODEL.md`)
  adds one isolated `CardBox` per card. The record stores only
  `{ id, albumPath, cardId, page, classification, imagePath, imageWidth,
  imageHeight, x, y, scale }` per card; the album JSON and image bytes are read on demand
  through `workspaceFiles.readBytes(sessionId, { path }, ...)` (module cache
  `albumCache`). The browser Remote returns a `Blob`; album JSON is decoded
  through the chunk's `decodeWorkspaceText` helper, while image bytes go to
  the object-URL hook unchanged. OCR/picture
  overlays are aligned from `bbox_px` percentages and toggled by the board's
  `T` toolbar button. Picture-card albums (`pocr album --cards picture`,
  `classification: "picture"`) render the cropped image itself; their empty
  `text_blocks` means no overlays. The footer is a disclosure button that
  expands/collapses the card text. Each card's top margin shows the caption and
  page provenance as `<caption> [pageN]` on the left and a `···` actions menu on
  the right (copy ID/text, delete); classification remains in the details
  panel. Re-importing an album whose card-id set
  changed replaces its old boxes (call it a reload); unchanged albums are
  deduplicated as before. The detail panel's text area has the global
  `en-US`/`zh-Hans`/`ja-JP`/`es-ES` selector (no Original option; default
  `en-US`); missing translations show the unavailable message while the card
  footer keeps the original text.
- **Make a plugin depend on Plaza (Host side):** `export const inject =
  ['plaza']` and, in `apply`, call `ctx.plaza.registerProvider({ id, label,
  description, transform(data) })`; return its disposer in `ctx.effect`.
- **Register a data view (Client side):** `inject: ['plazaClient']`, then
  `ctx.plazaClient.register({ id, label, canvas, editor, openable, hideConfigSave })`.
  `canvas` receives `{ record, status, onChange, plaza, providerId, sessionId,
  registerCapture, registerSerialize, registerOpenFile, registerPanelInset,
  tabId, onFocus, workspace }`; `editor`
  receives `{ record, status, onChange, plaza, providerId, sessionId,
  focusedId, detailLanguage, onDetailLanguageChange, workspace }`. Set
  `openable: true` to
  enable the **Open** button in the Plaza header actions. Set `hideConfigSave: true` to omit Plaza's
  editor-head Save configuration row when the provider imports configuration
  elsewhere (KGV does this). The global detail language selector
  (`en-US`, `zh-Hans`, `ja-JP`, `es-ES`; default `en-US`) is persisted in
  `localStorage`; each selected locale reads `card.translations[locale]`, and
  missing translations show the exact unavailable message.
- **Workspace setting:** the Plaza settings page has a **Workspace** section
  with a path field and **Browse**. **Browse** renders the shared
  `directory.browser.dialog` Factory (the chat-session workspace pane's
  directory browser) through `renderFactorySlot` and supplies it with
  `uiWorkspace.listDirectory` / `createDirectory`; the old `PathBrowser` is
  only a fallback. The path is the single data workspace
  shared by Plaza's views; dependent plugins must not store their own
  workspace path. The Canvas/editor provider props carry `workspace`, and the
  Host exposes `ctx.plaza.getWorkspace()`; the built-in Open dialog starts in
  the workspace and offers a **Workspace** button. `saveConfig` always writes
  the tab configuration into the current workspace; the editor-head Save row
  shows the workspace read-only and has no per-tab path input. KGD treats the
  workspace as its documents workspace, Workbench as its card-configuration
  directory, and KGV config files in it may reference raw source data by
  path outside the workspace.
- **Composer file references:** `host/file-reference.js` mounts the shared
  workspace into the message composer's `@` → **Files & folders** completion.
  It wraps the active DSH `fileReferences` provider's `list`, appends the Plaza
  workspace folder (and its one-level directory listings when drilled) to the
  Session candidates, and deduplicates overlapping roots. Plaza paths are
  absolute. It does not index or fuzzy-search the Plaza tree; navigation is
  directory-by-directory through Tab/drill. The wrapper restores the provider's
  original `list` when Plaza unloads. The Host path is not part of the Client
  half.
- **Editor toggle:** the Plaza header's editor icon is the only fold/unfold
  control (providers using `hideConfigSave` get a compact titled head). The
  editor head has no fold button; a previous in-panel fold button caused
  visible jitter and was removed. When folded, a right-edge
  `dsw-plaza-editor-rail` button (from the current top inset to the bottom)
  reopens it and the canvas wrapper
  always reserves a 34px right gutter (not only while folded), keeping the
  canvas geometry stable during editor toggles. Providers that want
  their content to follow the panel opt in through the overlap variable below.
- **Editor overlap variable:** the `.dsw-plaza-canvas` wrapper sets
  `--dsw-plaza-editor-overlap` to `0px` when the editor is folded and to
  `max(0px, editorWidth - 34px)` while it is open. The 34px is the permanent
  rail gutter the canvas already excludes, so the variable is the panel's
  additional overlay into the provider canvas. KGD uses it to keep its
  centered document editor in the remaining space and transition in sync
  with the panel.
- **Provider top inset:** a canvas provider can call
  `registerPanelInset(px)` (an optional provider contract callback) to tell
  Plaza where the right-side editor panel and rail should start. KGD measures
  its document tab row and reports its height so the panel starts below the
  row and does not cover it; the inset is recalculated on resize. The panel
  height stays `body height - inset`.
- **Font size setting:** the Plaza settings page has an **Appearance** section
  with a **Font size (px)** number field (10–18, default 13). The value sets
  `--dsw-plaza-font-size` and `--dsw-plaza-font-scale` (fontSize / 13) on the
  Plaza root and `document.documentElement`. Plaza and dependent plugins scale
  their `font-size`/`line-height` declarations with
  `calc(<px> * var(--dsw-plaza-font-scale, 1))`; new dependent-plugin styles
  should follow that pattern so the setting affects them too.
- **Card model:** `plaza.cards.createId()` / `plaza.createCardId()` return
  `CD` + an 8-digit serial. `plaza.cards.create/normalize` enforce the Card
  envelope `{ id, metadata, relationships, data }`; `plaza.cards.hash`
  fingerprints the content. Card metadata carries `cardType`, `label`,
  timestamps, a hash, and the reserved `externalIds` map (TODO reconciliation).
  The Host half also exposes `ctx.plaza.createCardId()`. See
  [`docs/CARD_MODEL.md`](docs/CARD_MODEL.md).
- **Workbench Cards:** each Workbench card box is a Card with
  `metadata.cardType = "workbench-card"`; `data` holds `layout`, `picture`,
  and `caption`; legacy card boxes are migrated on read and persisted. Image
  boxes remain separate non-Card objects.
- **Shared context:** `plaza.shared.register(sourceId, { providerId, tabId,
  cards, entities })` replaces that source's reactive payload. Plaza prunes
  sources when their `tabId` leaves the open tab list; hidden tabs keep their
  payload so a KGV entity or Workbench card stays searchable in another view.
  API: `getCard`, `getEntity`, `search`, `subscribe`, `getSnapshot`.
- **Shared search palette:** `plaza.search.open({ anchor, onSelect })` renders
  the Plaza-owned palette (All / Entities / Cards / Classes). Views keep
  `Ctrl+Enter`/`Meta+Enter` and adapt the selected result; KGD inserts
  references, KGV overlays nodes, Workbench selects a board card. The palette
  UI/CSS lives in Plaza, not in a dependent plugin.
- **Unified editor panel:** Workbench starts with custom Card data, then
  collapsible Metadata, then collapsible Relationships & properties; KGD
  starts with collapsible Metadata then collapsible Relationships & properties.
- **Standalone Plaza tab:** a keyed `main` panel (`key: 'plaza'`) renders
  `PlazaPage` → `PlazaView`. The `sidebar.session.action` HOC (`id:
  'plaza-open'`, order `0`) renders the shell's New Session `children` plus
  the circular icon-only **Open Plaza** button; the button opens `?plaza=1` in
  a new browser tab, and that page's Plaza `apply` calls
  `ctx.layout.selectPanel('plaza')`. While Plaza is the active main panel the
  left sidebar is hidden, so the Plaza page is a full-width workspace. The
  Plaza header carries its own tab strip and the four action buttons. A
  module-level tab store (`createPlazaTabStore`) owns only the tab list,
  active-tab pointer, and boot flag. Dependent plugins' tabs and canvases
  appear in this browser tab through the unchanged `plazaClient` registration.
  The bottom-left composer toggle and embedded Conversation overlay were
  removed; Plaza hosts no chat surface. The chat-session
  background, the View-row trailing tab strip, chat-header Plaza utilities,
  **Show chat** / **Hide chat**, and the Ctrl+Enter toggle were removed.
- **Optional capture:** in the canvas component, call
  `registerCapture(() => dataUrlOrPromise)` in an effect and
  `registerCapture(null)` in its cleanup, so the Plaza snapshot button can
  capture a reliable image (WebGL layers, render targets, etc.).
- **Optional serialize:** in the canvas component, call
  `registerSerialize(() => configObjectOrPromise)` in an effect and
  `registerSerialize(null)` in its cleanup, so Plaza's "Save configuration"
  button captures the tab's full current state (not just the persisted record).
- **Optional open-file:** in the canvas component, call
  `registerOpenFile((path) => Promise)` in an effect and
  `registerOpenFile(null)` in its cleanup; the Open picker calls it
  with the chosen path. Call `onFocus(id)` (or `onFocus(null)`) when the
  selected node changes so the editor can show its details.
- **Read / write / extract (client api):** `getState`/`putState`,
  `getTab`/`putTab`/`deleteTab`, `transform(providerId, record)`,
  `getSettings`/`putSettings`, `saveSnapshot(dataUrl)`,
  `getConfigInfo`/`saveConfig({ config })`.
- **After any `src/client.js`/`package.json`/`index.js`/`host/*.js` change:** `plugin_manager`
  `set_plugin` with `target: 'include:plaza'`, `enabled: true` to recompose;
  verify with `cordis_inspect` `Slots.listSubTree` that `main` has the keyed
  `plaza` entry, `sidebar.panellist` has no Plaza entry,
  `sidebar.session.action` has `id: 'plaza-open'`, and the three retired
  conversation slots (`conversation.hero.frame`,
  `conversation.session.header.views.trailing`,
  `conversation.session.header.utilities`) have no Plaza entry. Hard-refresh
  the page if the client half did not reload.
- **After a `src/client.workbench.js`-only change:** also touch `src/client.js`
  so the entry rev bumps and the browser refetches the changed chunk.
