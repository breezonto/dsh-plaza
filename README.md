# Plaza

A DeepSeek Harness (DSH) **base plugin** — the external data router and
previewer that other plugins register into. Plaza renders as a standalone
**full-width main panel in its own browser tab** (the left sidebar is hidden
there), opened by the circular icon-only **Open Plaza** button beside **New
Session**: a **tab strip** of data views, a **canvas** for
previewing and inspecting data, a **foldable, resizable editor panel**, a
**snapshot** button, a **searchable Open file picker**, and a **settings**
page. Plaza no longer renders behind the chat session and adds no
left-sidebar panel entry.

Plaza's shell renders no view-specific data itself. Its built-in **Workbench**
data view and dependent plugins (such as `dsh-babylon`, `dsh-kgd`, and
`dsh-kgv`) supply the data views. They implement Plaza's **abstract contract**:
a data view (canvas and editor) plus a `transform(data) → corpora` function
that turns their data into LLM-readable text. Plaza also **persists** tabs,
per-tab records, metadata, and settings across sessions.

## Documentation

- [`AGENTS.md`](AGENTS.md) — shared context for AI agents (read this first).
- [`docs/TERMINOLOGY.md`](docs/TERMINOLOGY.md) — shared vocabulary and documentation conventions for Plaza and its dependent plugins.
- [`../SKILL.md`](../SKILL.md) — orchestration and installation guide for the Plaza plugin family.
- [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) — components, data flow, extension points.
- [`docs/CARD_MODEL.md`](docs/CARD_MODEL.md) — Card envelope, `CD` ids, shared context/search, and future semantic-view/reconciliation design.
- [`docs/DEVELOPMENT.md`](docs/DEVELOPMENT.md) — install, debug loop, dependent-plugin recipe.
- [`docs/requirements/REQ-0.md`](docs/requirements/REQ-0.md) — the current requirements, constraints, and roadmap.
- [`docs/WIKI.md`](docs/WIKI.md) — FAQ, troubleshooting, glossary.

## Features

- **Tab manager** — open tabs of any registered data-view type from a `+` menu,
  close them with `×`, rename them by double-clicking a tab (or pressing `F2`
  on a focused tab), and drag a tab left or right to reorder it. New tabs are
  named `<provider> 0`, `<provider> 1`, … per type. Tabs, order, and the active
  tab persist across sessions.
- **Preview canvas** — a full-bleed area each data view renders its own preview
  into (e.g. a 3D viewport or a graph).
- **Workbench (built-in)** — a PureRef-style pan/zoom board that is the
  default `+` tab entry. The **Open** button in the Plaza header actions opens
  a searchable file explorer: opening a `cards.json` **card-model** album
  imports its cards, and opening an image places it on the board (dragging
  works too). Each card is an isolated box with its image, OCR/picture
  overlays, and caption; picture-card albums render the crop itself and the
  footer expands/collapses. Each card's top-left caption and page provenance
  read like `p0019-01 [page19]`, and its top-right `···` menu offers copy and
  delete actions. The
  editor panel follows the **Card data → Metadata → Relationships &
  properties** order (the last two collapsible). Each card box is a **Card**
  (`metadata.cardType = "workbench-card"`) with its picture/caption in `data`
  and its layout in `data.layout`; Shift/Ctrl-click (or
  right-drag a marquee) selects multiple nodes; drag any selected node to move
  the group or press Delete to remove it. Left-dragging empty space pans without
  clearing the selection; only an empty-space click clears the details. Tabs are not
  auto-opened on first launch. Its **Save configuration** action writes the
  board configuration into the shared Plaza workspace.
- **Card model and shared context** — Plaza owns the **Card** envelope
  (`id`, `metadata`, `relationships`, `data`), generates `CD` + numeric card
  identifiers through `plaza.cards.createId()`, and keeps a reactive
  session-scoped registry of Cards and entities (`plaza.shared`). KGD, KGV,
  and Workbench register their current Cards/entities; Plaza prunes a tab's
  payload when that tab closes but keeps it while the tab is merely hidden.
- **Shared entity/Card search** — a Plaza-owned palette opened from any view
  with **Ctrl+Enter** (the view passes an `onSelect` adapter). It searches
  entities and Cards from all registered views with **All / Entities / Cards /
  Classes** filters. Each view decides how to adapt a result; the palette UI
  and CSS live in dsh-plaza, not in KGD.
- **Open file picker** — the folder icon button in the Plaza header actions
  (tooltip **Open file**) opens a modal file explorer
  with directory browsing and recursive filename search. It starts in the
  shared Plaza workspace and has a **Workspace** button beside Home/Up;
  selecting a file routes it to the active view's opener.
- **Multilingual details** — the Workbench detail panel's text area has a
  global language selector with exactly four locales: English (US), Simplified
  Chinese, Japanese, and Spanish (Spain). The choice persists and follows the
  selected card (default `en-US`); a missing translation shows
  "The language selected not available now". Card footers always show the
  original OCR text.
- **Standalone Plaza browser tab** — a circular icon-only **Open Plaza** button
  sits beside **New Session** in the left sidebar and opens the current DSH
  page with `?plaza=1` in a new browser tab. That tab selects Plaza as its
  main panel and hides the left sidebar, giving Plaza the full window width.
  The Plaza header holds the tab strip and its **Open**, **Snapshot**,
  **Settings**, and editor controls, and the canvas/editor below show the
  active data view. Data views (the built-in **Workbench** and dependent
  plugins' views such as **Knowledge Graph**, **3D models**, and **Ontology
  Documents**) appear as tabs and render their UI in this same browser tab.
  The browser tab title is `DSH Plaza | <active tab name>` and
  follows tab switches and renames. The chat session is no longer a Plaza
  background and the chat header has no Plaza controls.
- **Chat-shell branding** — while `dsh-plaza` is enabled, the brand at the top
  of the left chat-session sidebar reads **DSH Plaza** instead of the shell's
  product label, and the chat-shell browser tab reads
  `DSH Plaza | Workspaces` regardless of which session is open. Disabling the
  plugin restores the shell's own brand and title. This applies only to the
  chat shell; the standalone Plaza page keeps `DSH Plaza | <active tab name>`.
  The standalone Library tab (`library` panel) is its own surface and keeps
  `DSH Plaza | Library`, owned by `dsh-library`.
- **Foldable, resizable editor** — a right-side overlay holding the active
  data view's editor (for Workbench, the selected-node details); toggle it with
  the panel icon in the Plaza header.
  When folded, a narrow right-edge **Editor** rail remains so the panel can be
  reopened without reaching for the header. The canvas permanently reserves the
  rail gutter so data-view content keeps a stable width across editor toggles.
  The panel and rail can start below a canvas-reported top inset (the KGD
  document tab row) so they do not cover that row. Resize by dragging its left
  edge.
- **Snapshot** — the camera button captures the active view and writes a PNG to
  the configured output directory (default `$DSH_HOME/plaza-snapshots`).
- **Settings** — the gear button opens an in-viewport settings page; currently
  it configures the shared **Workspace** path (with **Browse**), an
  **Appearance → Font size** base (10–18 px, default 13), which scales Plaza
  and all dependent plugins, and the snapshot output path, with an extensible
  section layout. **Browse** opens the same directory browser used by the
  chat-session workspace pane's **Add workspace** flow. Dependent views
  inherit the workspace from Plaza instead of
  keeping their own working-directory setting.
- **Composer file references** — the shared **Workspace** is mounted into the
  message composer's `@` → **Files & folders** menu as a folder. Press Tab (or
  the row's drill affordance) to descend one directory level at a time; nested
  files are not flattened into the global file-name search. Plaza paths insert
  as absolute `@...` references. Hidden entries, excluded build/dependency
  directories, and symlinks are not offered. The mount follows the configured
  workspace and deduplicates overlapping Session workspaces.
- **Cross-session persistence** — tabs, records, metadata, and settings are
  stored in the DSH storage backend (`$DSH_HOME/storages/plaza.json`).
- **Abstract transform contract** — each provider implements
  `transform(data) → corpora`; Plaza exposes it over its HTTP API so dependent
  plugins and future agent integrations can extract LLM-readable text.

## Requirements

- DeepSeek Harness `^0.4.1-alpha.1`.
- The Web GUI (the plugin is a browser bundle), the `storage` backend, and the
  `webServer` service (all ship with DSH).
- DSH's `fileReferences` service for the composer's `@` mount (ships with the
  Web GUI). Without it Plaza still runs; only the Plaza file-reference mount is
  absent.
- DSH's standard `main` keyed slot and `sidebar.session.action` HOC slot (both
  ship with the current Web UI; no special DSH branch is required).

## Install

1. Copy this directory somewhere on disk (it is a local bundle).
2. In DSH, open **Settings → Plugins → Add plugin** and choose the directory
   containing `package.json`.
3. Enable the **Plaza** row if it is not enabled automatically.

Or, if you manage plugins through the plugin manager, install the bundle from
this directory (`install_bundle`).

## Usage

1. In the chat browser tab, click the circular icon-only **Open Plaza** button
   beside **New Session** in the left sidebar. The browser opens a new tab on
   the standalone Plaza main panel; that page hides the left sidebar.
2. In the Plaza header, use **+** to open a data view (e.g. **3D models**,
   **Knowledge Graph**, or **Ontology Documents**). Use `×` to close a tab,
   double-click a tab (or press `F2`) to rename it, or drag a tab to reorder
   it. The tabs and the active data view's UI all live in this browser tab.
3. Use the right-side editor panel for the active data view's editor (or, in
   Workbench, details for the selected node).
4. In a **Workbench** tab, click **Open** next to the camera and search for a
   `cards.json` album to import it (or open a board image). Select a node on the
   board to see its details in the editor panel.
5. Click the **camera** to snapshot the current view; the saved path is shown in
   a toast.
6. Click the **gear** to open settings, set the shared **Workspace**, the
   **Font size**, and snapshot **Output path**, and confirm dependent plugin
   views use that workspace and scale with the font size.
7. Return to the original browser tab for the chat session; Plaza no longer
   overlays it.

## Architecture

Plaza is a bundle with a Host half and a browser half.

- **Host half** (`index.js`) — the `plaza` service: a **provider registry**
  (dependent Host plugins call `registerProvider`), a **storage unit**
  (`plaza` → `records`/`meta`/`state` tables) for cross-session persistence, a
  same-origin **HTTP route** (`/api/plaza`) for tabs, records, settings, and
  snapshots, and a **snapshot writer** (writes the decoded PNG to the output
  directory). Settings are `{ workspace, outputPath, fontSize }`; saved tab
  configurations always land in the shared workspace.
- **Browser half** (`src/client.js`) — the `plazaClient` registry (dependent Client
  plugins call `register` with `canvas`/`editor` React components), plus the
  standalone `main` panel (`key: 'plaza'`) and the **Open Plaza** sidebar
  action. The shared view renders its own tab strip, the active data view's
  canvas, the editor overlay, the snapshot/settings controls, and the settings
  page. Pure Workbench card/album data logic is split into the package-local
  `src/client.workbench.js` chunk and loaded lazily by the entry; the chunk
  also decodes DSH's browser Blob file bytes for card albums.

## Known limitations

- **English-only UI text** — the Plaza strings are plain English (not routed
  through the client locale service).
- **No browser-side render test** — the code is verified by live slot
  inspection, not screenshots.
- The editor width resets to its default when you leave and re-enter the Plaza
  view (it is component state, not persisted).
- Snapshot output and workspace paths should be absolute host filesystem paths;
  configuration saves do not expand `~`.
