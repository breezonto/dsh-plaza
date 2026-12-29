# Plaza plugin terminology

This file is the shared vocabulary for `dsh-plaza` and its dependent plugins
(`dsh-babylon`, `dsh-kgd`, and `dsh-kgv`). Use these terms consistently in
repository documents, UI copy, and commit messages.

## Surfaces and navigation

- **DSH** — DeepSeek Harness; the host application and Web GUI.
- **Plaza** — the base plugin (`@local/dsh-plaza`). It provides the Plaza
  surface and the shared machinery that dependent plugins register into. Do
  not call Plaza a sidebar, a panel that sits behind chat, or a provider.
- **Open Plaza** — the circular, icon-only button beside **New Session** in
  DSH's left sidebar. It opens the current page in a new browser tab with
  `?plaza=1`; that page selects the Plaza main panel and hides the left
  sidebar. Write it in bold as **Open Plaza**, never as "the Plaza button" or
  "the Plaza tab".
- **Plaza tab** — one tab in Plaza's own tab strip, representing an open data
  view instance. Use this for the in-product tab. Write **browser tab** when
  referring to the new window/tab opened by **Open Plaza** (or to the original
  chat page).
- **Plaza header** — the Plaza header of the Plaza page. It contains the tab strip,
  **+** (add a data view), **Open**, **Snapshot** (camera), **Settings**
  (gear), and the editor-toggle control.
- **Plaza tab strip** — the row of open Plaza tabs inside the Plaza header.
  Do not call it a tab bar; reserve "tab row" for the Ontology Documents
  document tabs.
- **Data view** — a view type contributed to Plaza by a provider: its entry in
  the **+** menu, canvas, and editor. The built-in data views are
  **Workbench**, **Ontology Documents** (KGD), **Knowledge Graph** (KGV), and
  **3D models** (Babylon).
- **Tab** — one open instance of a data view, with its own Plaza record. A data
  view is never auto-opened; create a tab with **+** in the Plaza header.
- **Workbench** — Plaza's built-in pan/zoom board (provider id `canvas`). Use
  the current name in all docs; **PureRef** is only the historical name.
- **Ontology Documents** — the KGD data view (provider id `kgd`).
- **Knowledge Graph** — the KGV data view (provider id `kgv`).
- **3D models** — the Babylon data view (provider id `babylon`).
- **Open** — the folder-icon button in the Plaza header that opens the
  searchable file picker. The picker starts in the Plaza workspace and has a
  **Workspace** shortcut. Do not confuse it with **Open Plaza**.
- **Save configuration** — the editor-head action that writes a tab
  configuration JSON into the Plaza workspace. KGV hides this row with
  `hideConfigSave: true`.
- **Snapshot** — the camera action in the Plaza header that captures the
  active canvas and writes a PNG to the configured output path.
- **Settings** — the gear action that opens Plaza settings: **Workspace**,
  **Appearance → Font size**, and **Snapshots → Output path**.
- **Editor panel** — the foldable, resizable editor panel owned by Plaza
  that hosts the active data view's editor. Use "right-side editor panel" or
  "editor panel", not "right sidebar". Its collapsed form is the **Editor
  rail**.
- **Document tab row** — the row of open KGD document tabs above the Markdown
  editor. Its **+** control opens the workspace file explorer. Do not call it
  the document tab row or the Plaza tab strip.
- **Workspace file explorer** — KGD's modal explorer over the Markdown files
  in the Plaza workspace, opened from the document tab row's **+**.
- **Plaza workspace** — the single host filesystem directory configured in
  Plaza settings. KGD uses its root for Markdown documents, Workbench saves
  card configurations there, and KGV imports graph configurations from it.
  Do not call it a working directory or a per-view workspace.
- **Open dialog** — the Plaza file picker opened by **Open**.
- **Plaza record** / **tab record** — the persisted record for one Plaza tab,
  stored in the `records` table. Provider metadata lives in `meta`; tab state
  and settings live in `state`.
- **Session** — a DSH chat session. Plaza records and settings persist across
  sessions.

## Plugin architecture

- **Provider** — a plugin's pair of Plaza registrations, identified by one
  provider id: Host `ctx.plaza.registerProvider(...)` (metadata and
  `transform`) and Client `ctx.plazaClient.register(...)` (canvas and editor).
  Prefer **data view** when describing what the user opens; reserve **provider**
  for the registration and for API/property names such as `providerId`.
- **Host half** — the plugin's `index.js`, running in the DSH Node host.
- **Browser half** / **client half** — the plugin's browser code, running in
  the Web GUI.
- **Canvas** — the data view's main visual surface, supplied to Plaza as the
  `canvas` component.
- **Editor** — the data view's right-side-panel component, supplied to Plaza
  as the `editor` component.
- **Transform / corpora** — the abstract Host contract
  `transform(data) → string` that turns a Plaza record into LLM-readable
  corpora text. Exposed through `POST /api/plaza/:providerId/transform` and
  the client `plaza.transform(providerId, record)`.
- **Shared context** — the session-scoped, reactive `plaza.shared` registry of
  Cards, entities, and classes registered by data views. It is not persisted.
- **Card** — a Plaza envelope with `{ id, metadata, relationships, data }`.
  Every Card has a **Card id** in the form `CD` + 8 digits, generated by
  `plaza.cards.createId()` on the client or `ctx.plaza.createCardId()` on the
  host. Use `cardId` only for the code/property name.
- **Shared search palette** — the Plaza-owned entity/Card/class search UI
  opened with **Ctrl+Enter** / **Meta+Enter** from a data view. Its filters
  are **All / Entities / Cards / Classes**. Do not call it "KGD's palette" or
  "KGV's search menu".

## Documentation conventions

- For navigation, write the concrete path: "In the chat browser tab, click
  **Open Plaza**, then click **+** in the Plaza header and choose
  **Ontology Documents**." Avoid shorthand paths such as "Plaza → Ontology
  Documents" and avoid saying that a data view's tab appears automatically.
- Use "right-side editor panel" for Plaza's panel and "left sidebar" only for
  DSH's chat sidebar (where **Open Plaza** lives) or the shell's sidebar
  column.
- Use **plaza-tabs.json** for `$DSH_HOME/plaza-tabs.json`, the common mirror
  of Plaza tab state.
- Use "Open" for the file picker button and **Open Plaza** for the sidebar
  control; capitalize both exactly as shown.
- Refer to the example data as the shared example Plaza workspace
  (`assets/plaza-example-workspace` in the DSH workspace), not as a plugin-local
  directory.
- Keep feature requirements in `docs/requirements/REQ-N.md`; keep current
  behavior in `docs/requirements/REQ-0.md`, and mark superseded behavior as
  historical in the record that described it.
