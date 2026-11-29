# Plaza

A DeepSeek Harness (DSH) **base plugin** — the external data router and
previewer that other plugins register into. It adds a **Plaza** panel to the
left sidebar (between **Corpora** and **Automation tasks**) whose view is a
small data browser: a top bar with **data-view tabs**, a background **canvas**
for previewing and inspecting data, and a **foldable, resizable right-side
editor** for editing data.

Plaza itself renders no data. It provides the **abstract contract** that
dependent plugins (such as `dsh-babylon`) implement: a data view (tab, canvas,
editor) plus a `transform(data) → corpora` function that turns their data into
LLM-readable text. Plaza also **persists** each provider's records and metadata
across chat sessions.

## Documentation

- [`AGENTS.md`](AGENTS.md) — shared context for AI agents (read this first).
- [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) — components, data flow, extension points.
- [`docs/DEVELOPMENT.md`](docs/DEVELOPMENT.md) — install, debug loop, dependent-plugin recipe.
- [`docs/requirements/REQ-0.md`](docs/requirements/REQ-0.md) — baseline requirements; add `REQ-N.md` files here to propose features.
- [`docs/WIKI.md`](docs/WIKI.md) — FAQ, troubleshooting, glossary.

## Features

- **Plaza sidebar entry** — a panel icon in the left navigation, between
  **Corpora** and **Automation tasks**.
- **Data-view tabs** — one tab per registered provider (dependent plugin); the
  tabs live in the top bar.
- **Preview canvas** — a full-bleed background area each provider renders its
  own preview into (e.g. a 3D viewport).
- **Foldable editor** — a right-side overlay that holds the active provider's
  editing tools; toggle it with the panel icon in the top bar.
- **Resizable editor** — drag the editor's left edge to widen or narrow it.
- **Cross-session persistence** — provider records and metadata are stored in
  the DSH storage backend (`$DSH_HOME/storages/plaza.json`), so they survive
  across chat sessions.
- **Abstract transform contract** — each provider implements
  `transform(data) → corpora`; Plaza exposes it over its HTTP API so dependent
  plugins and future agent integrations can extract LLM-readable text.

## Requirements

- DeepSeek Harness `^0.2.3-alpha.2`.
- The Web GUI (the plugin is a browser bundle), the `storage` backend, and the
  `webServer` service (all ship with DSH).

## Install

1. Copy this directory somewhere on disk (it is a local bundle).
2. In DSH, open **Settings → Plugins → Add plugin** and choose the directory
   containing `package.json`.
3. Enable the **Plaza** row if it is not enabled automatically.

Or, if you manage plugins through the plugin manager, install the bundle from
this directory (`install_bundle`).

## Usage

1. Click **Plaza** in the left sidebar.
2. Click a tab in the top bar to switch data views.
3. Use the editor on the right to change the data (it saves automatically).
4. Drag the editor's left edge to resize it; toggle it with the panel icon in
   the top bar.

## Architecture

Plaza is a bundle with a Host half and a browser half.

- **Host half** (`index.js`) — the `plaza` service: a **provider registry**
  (dependent Host plugins call `registerProvider`), a **storage unit**
  (`plaza` → `records`/`meta` tables) for cross-session persistence, and a
  same-origin **HTTP route** (`/api/plaza`) that the browser half uses to list,
  read, write, and transform records.
- **Browser half** (`client.js`) — the `plazaClient` registry (dependent Client
  plugins call `register` with `canvas`/`editor` React components), plus the
  **Plaza page** registered into the `main` slot and the `sidebar.panellist`
  entry. The page renders the tab bar, the active provider's canvas, and the
  editor overlay.

## Known limitations

- **English-only UI text** — the page strings are plain English (not routed
  through the client locale service).
- **No browser-side render test** — the code is verified by live slot
  inspection, not screenshots.
- The editor width resets to its default when you leave and re-enter the Plaza
  view (it is component state, not persisted).
