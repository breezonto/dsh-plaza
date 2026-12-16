# Plaza

A DeepSeek Harness (DSH) **base plugin** — the external data router and
previewer that other plugins register into. Plaza renders as the workspace
behind an active Conversation: a right-aligned **tab strip** in the
Conversation View row, a background **canvas** for previewing and inspecting
data, a **foldable, resizable right-side editor**, a **snapshot** button, a
**searchable Open file picker**, and a **settings** page. There is no separate
Plaza left-sidebar entry or standalone page.

Plaza itself renders no data. It provides the **abstract contract** that
dependent plugins (such as `dsh-babylon` and `dsh-kgv`) implement: a data view
(tab, canvas, editor) plus a `transform(data) → corpora` function that turns
their data into LLM-readable text. Plaza also **persists** tabs, per-tab
records, metadata, and settings across chat sessions.

## Documentation

- [`AGENTS.md`](AGENTS.md) — shared context for AI agents (read this first).
- [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) — components, data flow, extension points.
- [`docs/DEVELOPMENT.md`](docs/DEVELOPMENT.md) — install, debug loop, dependent-plugin recipe.
- [`docs/requirements/REQ-0.md`](docs/requirements/REQ-0.md) — baseline requirements; `REQ-N.md` files are the change log.
- [`docs/WIKI.md`](docs/WIKI.md) — FAQ, troubleshooting, glossary.

## Features

- **Tab manager** — open tabs of any registered data-view type from a `+` menu,
  close them with `×`, rename them by double-clicking a tab (or pressing `F2`
  on a focused tab), and drag a tab left or right to reorder it. New tabs are
  named `<provider> 0`, `<provider> 1`, … per type. Tabs, order, and the active
  tab persist across sessions.
- **Preview canvas** — a full-bleed area each provider renders its own preview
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
  right-side panel shows details for the selected node, with its fields grouped
  in a foldable **Metadata** section. Shift/Ctrl-click (or
  right-drag a marquee) selects multiple nodes; drag any selected node to move
  the group or press Delete to remove it. Left-dragging empty space pans without
  clearing the selection; only an empty-space click clears the details. Tabs are not
  auto-opened on first launch.
- **Open file picker** — the folder icon button in the Plaza header actions
  (tooltip **Open file**) opens a modal file explorer
  with directory browsing and recursive filename search; selecting a file
  routes it to the active view's opener.
- **Multilingual details** — the Workbench detail panel's text area has a
  global language selector with exactly four locales: English (US), Simplified
  Chinese, Japanese, and Spanish (Spain). The choice persists and follows the
  selected card (default `en-US`); a missing translation shows
  "The language selected not available now". Card footers always show the
  original OCR text.
- **Chat-session background** — when the current Conversation is active and
  Plaza has at least one valid tab, the Plaza workspace renders behind the
  chat content. Plaza's tab strip sits at the right end of the Conversation
  View tab row, after **Chat**, **Trajectory**, and the **...** launcher, with
  its add button immediately before the tabs; the header stays at two rows.
  The tabs use the View tabs' label style and selected underline, with a violet
  selected accent so the open Plaza tab stays distinct from the blue Chat tab;
  each close glyph matches its tab's color. Its **Open**, **Snapshot**,
  **Settings**, and editor buttons appear in the chat header's right-side
  utilities when the Plaza surface is revealed. The **Show chat** / **Hide
  chat** toggle sits in that same right side, immediately left of the
  Session-panel toggle, and uses the same 28px neutral icon-button treatment
  as the other utilities. **Ctrl+Enter** toggles the same state while focus is
  outside an editable field or open menu/dialog; the composer's own
  Ctrl+Enter send/steer binding is preserved. Hiding
  the chat keeps the header visible, hides the Conversation View tabs and More
  while leaving the Plaza tabs, and makes the Plaza canvas and editor
  interactive. The chat header's Session panel, More actions, and Open sidebar
  controls are disabled and gray while the chat is hidden. Showing the chat
  restores those controls and the chat overlay over an additional readability
  veil.
  With no Plaza tab, the chat keeps the default background.
- **Foldable, resizable editor** — a right-side overlay holding the active
  provider's editor (for Workbench, the selected-node details); toggle it with
  the panel icon, resize by dragging its left edge.
- **Snapshot** — the camera button captures the active view and writes a PNG to
  the configured output directory (default `$DSH_HOME/plaza-snapshots`).
- **Settings** — the gear button opens an in-viewport settings page; currently
  it configures the snapshot output path, with an extensible section layout.
- **Cross-session persistence** — tabs, records, metadata, and settings are
  stored in the DSH storage backend (`$DSH_HOME/storages/plaza.json`).
- **Abstract transform contract** — each provider implements
  `transform(data) → corpora`; Plaza exposes it over its HTTP API so dependent
  plugins and future agent integrations can extract LLM-readable text.

## Requirements

- DeepSeek Harness `^0.2.3-alpha.2`.
- The Web GUI (the plugin is a browser bundle), the `storage` backend, and the
  `webServer` service (all ship with DSH).
- For the chat-session background integration, a DSH build whose Conversation
  package provides the `conversation.session.header.views.trailing` list slot
  (with its presence hook for keeping the View row mounted) and the
  `variant`/`phase` owner props on `conversation.hero.frame` (the DSH changes
  on branch `feat/backgroud-plaza`). Plaza's UI is unavailable without those
  Conversation extension points.

## Install

1. Copy this directory somewhere on disk (it is a local bundle).
2. In DSH, open **Settings → Plugins → Add plugin** and choose the directory
   containing `package.json`.
3. Enable the **Plaza** row if it is not enabled automatically.

Or, if you manage plugins through the plugin manager, install the bundle from
this directory (`install_bundle`).

## Usage

1. Open an active chat session. In the Conversation View row, use **+**
   immediately left of the Plaza tabs to open a data view (e.g. **3D models**
   or **Knowledge Graph**); the tabs sit at the right end of the row. Use `×`
   to close a tab, double-click a tab (or press `F2`) to rename it, or drag a
   tab to reorder it.
2. Press **Hide chat** in the header's right-side utilities (just left of the
   Session-panel toggle)—or press **Ctrl+Enter** outside an editable field or
   open menu/dialog—to reveal and interact with the Plaza workspace. The four
   Plaza action buttons then appear to its left, the Chat/Trajectory tabs hide
   while the Plaza tabs remain, and the Session panel, More actions, and Open
   sidebar controls are disabled and gray.
3. Use the right-side panel for the active provider's editor (or, in Workbench,
   details for the selected node).
4. In a **Workbench** tab, click **Open** next to the camera and search for a
   `cards.json` album to import it (or open a board image). Select a node on the
   board to see its details in the right panel.
5. Click the **camera** to snapshot the current view; the saved path is shown in
   a toast.
6. Click the **gear** to open settings and set the snapshot **Output path**.
7. Press **Show chat** to restore the overlay. With no Plaza tab, the chat
   keeps the default background, and **+** remains available in the View row.

## Architecture

Plaza is a bundle with a Host half and a browser half.

- **Host half** (`index.js`) — the `plaza` service: a **provider registry**
  (dependent Host plugins call `registerProvider`), a **storage unit**
  (`plaza` → `records`/`meta`/`state` tables) for cross-session persistence, a
  same-origin **HTTP route** (`/api/plaza`) for tabs, records, settings, and
  snapshots, and a **snapshot writer** (writes the decoded PNG to the output
  directory).
- **Browser half** (`client.js`) — the `plazaClient` registry (dependent Client
  plugins call `register` with `canvas`/`editor` React components), plus the
  Conversation-background frame, the right-aligned View-row tab strip, and the
  chat-header Plaza utilities. The shared view renders the tab strip, the
  active provider's canvas, the editor overlay, the snapshot/settings controls,
  and the settings page.

## Known limitations

- **English-only UI text** — the Plaza strings are plain English (not routed
  through the client locale service).
- **No browser-side render test** — the code is verified by live slot
  inspection, not screenshots.
- The editor width resets to its default when you leave and re-enter the Plaza
  view (it is component state, not persisted).
- Snapshot output paths should be absolute host filesystem paths; `~` is not
  expanded.
