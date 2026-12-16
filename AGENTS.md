# AGENTS.md

> Shared context for AI agents and any base model working on this repository.
> Read this first; the files in `docs/` hold the full details.

## What this is

**Plaza** (`@local/dsh-plaza`) is a DeepSeek Harness (DSH) **base plugin** — the
external data router and previewer that other plugins register into. It adds a
**Plaza** panel to the left sidebar (between **Corpora** and **Automation
tasks**) whose view has: a **tab manager** (open/close/rename/reorder data-view tabs),
a background **canvas** for previewing and inspecting data, a **foldable,
resizable right-side editor**, a **snapshot** (camera) button, a **settings**
(gear) button with an in-viewport settings page, and a **built-in "Workbench"
data view** (a PureRef-style pan/zoom board; a top-bar **Open** button opens a
searchable file picker, and the right-side editor is the selected-node detail
panel), plus an embedded **Conversation overlay** reusing the shipped chat
message scroll and composer over the canvas. Dependent plugins (`dsh-babylon`, `dsh-kgv`) register more
data views; Plaza persists tabs, records, metadata, and settings across chat
sessions, and starts with no tab auto-opened. On an active Conversation, Plaza
also renders as the workspace behind the chat content when Plaza has a valid
tab; the chat header carries the Plaza tabs and a show/hide chat-overlay
toggle.

## Critical DSH constraints (do not re-learn these the hard way)

1. **A `main` panel is root-scoped and keyed.** Register the page into `main`
   with a `key`, and register the same string as `id` into `sidebar.panellist`.
   The sidebar row selects the matching `main` entry; a `main` panel receives no
   `sessionId` — it is a global panel, not a per-session view.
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
   cell), leaving a blank panel. Wrap the page body in a React error boundary.
7. **`main` panel height.** The panel root must fill its flex container — use
   `height: 100%; width: 100%; flex: 1; min-height: 0`.
8. **Panel ordering.** `sidebar.panellist` sorts by ascending `order`. Plaza uses
   `order: 9` to sit between `corpora` (5) and `schedules`/Automation tasks (10).
9. **Browser canvas capture.** WebGL canvases return a blank `toDataURL` unless
   the engine sets `preserveDrawingBuffer: true`, and sigma.js uses several
   layered canvases. Providers can register a `capture` function (see the
   cheatsheet) for a reliable screenshot; Plaza falls back to the first
   `<canvas>` otherwise.
10. **The Open file picker lists/searches files via a terminal shell.** There
    is no client API that lists arbitrary folders, so `FileOpenDialog` runs
    `ls -1p --color=never` and a pruned `find | grep` through
    `ctx.remote.terminal`, and reads bytes through
    `ctx.remote.workspaceFiles.readBytes`. Both need the
    `dsh.client.inject` deps `@deepseek-ai/dsh-api-remotes`,
    `@deepseek-ai/dsh-api-workspace-files`,
    `@deepseek-ai/dsh-api-terminal-controller`,
    `@deepseek-ai/dsh-client-ui-sidebar-right`, and the client `inject` keys
    `remote`, `remote.workspaceFiles`, `remote.terminal`, `sidebarRight`.
11. **The chat-session background needs three Conversation extension points.**
    `conversation.hero.frame` is the root-scoped hoc around the scroll body;
    its owner props are `{ hero, variant, phase }`, so Plaza's
    `plaza-background` layer passes embedded occurrences through and wraps
    every main occurrence in a stable stage (inactive stages are
    `display: contents`) so the chat subtree never remounts. The background
    itself renders only in the active phase with a valid tab.
    `conversation.session.header.views.trailing` is a root-scoped list rendered
    after the Conversation View tabs and their More launcher; Plaza's
    `plaza-tabs` entry renders a right-aligned tab strip there with the add
    button before the tabs, and that
    registration keeps the View tab row mounted even with a single View. The
    header therefore stays at two rows: title row, then the View/Plaza tab row.
    The existing `conversation.session.header.utilities` slot carries Plaza's
    `plaza-utilities` entry at order `-11`, immediately left of the
    `session-panel` utility at `-10`. It renders the chat-overlay toggle and a
    portal host for the four Plaza action buttons, which the background
    `PlazaView` teleports into while the chat overlay is hidden. The background
    Plaza view itself renders no top bar.
    While the chat overlay is hidden, the Session panel, More actions, and
    right-sidebar expand controls in the chat header are disabled natively so
    they take the shared disabled (gray) treatment; they return to their
    normal state when the chat is shown. The disabled state is reapplied
    through a header MutationObserver if the header controls re-render.
    The required DSH change lives on the DSH checkout's
    `feat/backgroud-plaza` branch.

## Where things live

| File | Purpose |
|---|---|
| `index.js` | Host half: the `Plaza` service (provider registry, storage unit, `/api/plaza` HTTP route, snapshot writer). |
| `client.js` | Browser half: `plazaClient` registry + the Plaza page (tab manager, canvas/editor, snapshot, settings). |
| `cordis.patch.yml` | Loader patch that inserts the `plaza` row. |
| `package.json` | Manifest (`dsh.bundle.patch` + `dsh.client` + `engines.dsh`). |
| `locale/*.json` | Display metadata (`meta.title` / `meta.description`). |
| `icon.svg` | Sidebar panel icon. |
| `docs/ARCHITECTURE.md` | Components, data flow, extension points. |
| `docs/DEVELOPMENT.md` | Setup, debug loop, dependent-plugin recipe. |
| `docs/requirements/REQ-0.md` | Baseline requirements; `REQ-N.md` files here are the change log / feature proposals. |
| `docs/WIKI.md` | FAQ, troubleshooting, glossary. |

## Storage schema (`$DSH_HOME/storages/plaza.json`)

- `records` — one record per **tab**, keyed by tab id (the first tab of a
  provider reuses the provider id, so legacy records keep binding).
- `meta` — provider metadata, keyed by provider id.
- `state` — the tab-manager state (`tabs`, `activeTabId` under key `tabs`) and
  the settings (`{ outputPath }` under key `settings`), and per-tab config
  pointers (`{ [tabId]: filePath }` under key `configPaths`).

Plaza also maintains `$DSH_HOME/plaza-tabs.json`, a common JSON mirror of the
tab state (active-tab pointer + one entry per open tab with its last config
pointer), rewritten on every state/config change.

## Extension cheatsheet

- **Built-in data view:** the `canvas` provider (`Workbench`, id `canvas`)
  is registered first in `apply`, so it is the default `+` entry; its `canvas`
  is `InfiniteCanvasView` (pan/zoom board) and its `editor` is
  `PureRefDetails` (the selected-node detail panel). `openable: true` enables
  the top-bar **Open** file picker. Its record shape is
  `{ images, cards, view }` (`cards` holds card-model album boxes; a legacy
  `{ selectedPath }` still hydrates an image).
- **Card-model albums:** opening (top-bar **Open** or drop) a card-model JSON (`kind:
  "artbook-cards"`, see `/home/breezonto/workspace/ocr/docs/CARD_MODEL.md`)
  adds one isolated `CardBox` per card. The record stores only
  `{ id, albumPath, cardId, page, classification, imagePath, imageWidth,
  imageHeight, x, y, scale }` per card; the album JSON and image bytes are read on demand
  through `workspaceFiles.readBytes` (module cache `albumCache`). OCR/picture
  overlays are aligned from `bbox_px` percentages and toggled by the board's
  `T` toolbar button. Picture-card albums (`pocr album --cards picture`,
  `classification: "picture"`) render the cropped image itself; their empty
  `text_blocks` means no overlays. The footer is a disclosure button that
  expands/collapses the card text. Re-importing an album whose card-id set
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
  registerCapture, registerSerialize, registerOpenFile, onFocus }`; `editor`
  receives `{ record, status, onChange, plaza, providerId, sessionId,
  focusedId, detailLanguage, onDetailLanguageChange }`. Set `openable: true` to
  enable the top-bar Open button. Set `hideConfigSave: true` to omit Plaza's
  editor-head Save configuration path row when the provider imports
  configuration elsewhere (KGV does this). The global detail language selector
  (`en-US`, `zh-Hans`, `ja-JP`, `es-ES`; default `en-US`) is persisted in
  `localStorage`; each selected locale reads `card.translations[locale]`, and
  missing translations show the exact unavailable message.
- **Chat overlay:** a bottom-left composer toggle shows/hides the selected
  Session's Conversation via the `conversation.content` factory
  (`variant: 'embedded'`), with the messages and composer reused from DSH Chat.
  The main `plaza` entry declares the session-scoped child slot
  `plaza.chat.conversation`; `PlazaView` retains a `SessionReference`
  (`ctx.sessions.retain`, source `plaza`) and wraps the slot in
  `SessionProvider`. Composer visibility and message-scroll visibility are
  local state in `PlazaView`. Until a session switch completes, the previous
  retained reference stays rendered so the overlay does not unmount. The
  **Session** selector and **Show scroll** / **Hide scroll** button are
  Plaza-owned controls anchored above the real composer (its height is measured
  with a `ResizeObserver`), and the message scroll paints over an opaque
  overlay. Hiding the composer removes both controls and the scroll. The
  selector changes which Session's conversation is displayed, not yet the
  Plaza context delivered to the agent.
- **Chat-session background:** `PlazaView` has a `background` variant, and the
  `plaza-background` `conversation.hero.frame` layer renders it behind the
  chat content while the chat surface stays mounted. A module-level tab store
  (`createPlazaTabStore`) owns the tab list, active-tab pointer, boot flag, and
  per-session `chatHiddenBySession`/availability maps; the `plaza-tabs` entry
  in the View row's trailing list renders the shared tab strip, and the
  `plaza-utilities` header
  entry (order `-11`, immediately before `session-panel` at `-10`) renders the
  **Show chat** / **Hide chat** toggle plus a portal host for the four Plaza
  action buttons. The background `PlazaView` portals its Open/Snapshot/
  Settings/editor buttons into that host while the chat overlay is hidden, and
  renders no Plaza top bar itself. While the chat is hidden the Conversation
  View tabs and their More launcher are hidden, but the shared tab row and its
  Plaza tabs stay visible. The trailing tabs reuse the View tabs' label style
  and selected underline (with a violet selected accent); each close glyph
  follows its tab's color. The right-aligned trailing group places the add
  button before the tabs, and the header toggle shares the neighbors' 28px
  neutral icon-button treatment. The
  background workspace is `inert` while the chat
  is shown; the chat content has its own scrim and an added
  full-content veil above the Plaza workspace. The main occurrence always
  renders a stable stage (`display: contents` while inactive), so activating a
  Plaza tab never remounts the chat. With no valid tab the stage has no
  background and the default surface remains. The header toggle appears only
  while the background HOC publishes the Session as available; the hidden
  state is kept per Session while valid tabs exist, and removing the last
  valid tab clears it. The old standalone Plaza panel (with its own top bar)
  and its embedded chat overlay remain; removing the sidebar entry is future
  work.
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
  `registerOpenFile(null)` in its cleanup; the top-bar Open picker calls it
  with the chosen path. Call `onFocus(id)` (or `onFocus(null)`) when the
  selected node changes so the editor can show its details.
- **Read / write / extract (client api):** `getState`/`putState`,
  `getTab`/`putTab`/`deleteTab`, `transform(providerId, record)`,
  `getSettings`/`putSettings`, `saveSnapshot(dataUrl)`,
  `getConfigInfo`/`saveConfig({ path, config })`.
- **After any `client.js`/`package.json`/`index.js` change:** `plugin_manager`
  `set_plugin` with `target: 'include:plaza'`, `enabled: true` to recompose;
  verify with `cordis_inspect` `Slots.listSubTree` `{ root: 'main' }` (expect an
  `active` `plaza` key). Hard-refresh the page if the client half did not reload.
