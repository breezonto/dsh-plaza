# Plaza — Wiki

See [`TERMINOLOGY.md`](TERMINOLOGY.md) for the shared vocabulary used by Plaza
and its dependent plugins.

## FAQ

**What is Plaza for?**
Plaza is a base plugin (an "external data router and previewer"). It does not
render any data itself — it provides the shared surface (tab manager, canvas,
editor, snapshot, settings) and the shared machinery (provider registry,
cross-session persistence, the abstract `transform → corpora` contract) that
dependent plugins register into.

**Where is Plaza?**
Plaza is a standalone main panel in its own browser tab. Click the circular
icon-only **Open Plaza** button beside **New Session** in the left sidebar; the
browser opens the current DSH page with `?plaza=1` and selects the Plaza main
panel. That page hides the left sidebar column so Plaza gets the full window
width. Add data-view tabs with **+** in the Plaza header. There is no Plaza
entry in the sidebar panel list, and the chat session does not use Plaza as
its background.

**Why is the Plaza view empty?**
Because no dependent plugin is installed, or no tab is open. Install
`dsh-babylon`, `dsh-kgd`, or `dsh-kgv` (or use the built-in Workbench), then
click **+** in the Plaza header to open a data view.

**How do tabs persist across sessions?**
The tab list (order + active tab), per-tab records, provider metadata, and
settings are stored in the DSH storage backend under the `plaza` unit
(`$DSH_HOME/storages/plaza.json`, tables `records`, `meta`, `state`). The client
saves tab state with `PUT /api/plaza/state` and records with
`PUT /api/plaza/tab/:tabId`; on re-entry it restores from `GET /api/plaza`.

**What is the "transform" / corpora?**
`transform(data) → string` is the abstract contract Plaza defines and the
dependent plugin implements. It turns the plugin's data into LLM-readable text
(e.g. a 3D model record into "3D asset …"). It is exposed via
`POST /api/plaza/:providerId/transform` and the client `plaza.transform(id, record)`.

**How do I view an OCR card-model album on the Workbench board?**
In a Workbench tab, click **Open** in the Plaza header actions next to the camera, search for
`cards.json`, and open it (dragging it onto the board also works). Each card
becomes its own box showing the page image, OCR text-block overlays, dashed
sub-picture overlays, and the card caption. Use the `T` toolbar button to
toggle the overlays; drag a box to move it and Delete/Backspace to remove it.
Each card's top margin shows `<caption> [pageN]` at the left and a `···` menu
at the right for copying its ID/text or deleting the card.
Albums generated with `pocr album --cards picture` have one card per cropped
illustration: the crop is the box image and the footer caret expands/collapses
its text. Selecting a node shows its metadata, preview, and full text in the
editor panel; the metadata fields live in a foldable **Metadata** section;
the file tree is no longer in that panel—it lives in the
**Open** dialog in the Plaza header actions.

**How do I change the language of the card text?**
In the Workbench detail panel's **Text** section, use the language selector.
It offers exactly English (US), Simplified Chinese, Japanese, and Spanish
(Spain), and the choice is global across cards and tabs (persisted in the
browser; default `en-US`). The panel reads
`card.translations[locale]`; when that locale is absent it shows
`The language selected not available now`. Card footers always remain in the
original OCR language.

**How do I select multiple Workbench nodes?**
Shift/Ctrl-click (Cmd-click on macOS) toggles a node in the selection, or hold
the right mouse button and drag a rectangle to select every intersecting node.
Dragging any selected node moves the whole selection; Delete/Backspace or the
trash button removes it. The details panel follows the last focused node.

**Why doesn't panning clear the details panel?**
Left-dragging empty space pans the board without changing the selection;
selection is cleared only by a click (press and release without dragging) on
empty space.

**How does Plaza sit beside a chat session?**
It does not sit behind one. The chat session keeps its normal default
background; Plaza lives in a separate browser tab opened by **Open Plaza**.
That tab selects the Plaza main panel, hides the left sidebar, and shows
Plaza's own header with the data-view tab strip (add, rename, reorder, close)
and the **Open**, **Snapshot**, **Settings**, and editor buttons. Data views
(the built-in **Workbench** and dependent plugins' views) register into
`plazaClient` and therefore appear as tabs and canvases in this same tab. The
original chat tab has no Plaza tab strip, header utilities,
**Show chat** / **Hide chat** toggle, or Ctrl+Enter Plaza toggle.

**How do snapshots work?**
The camera button captures the active view (a provider-registered `capture`
function, or a generic `<canvas>.toDataURL` fallback), POSTs the image to
`POST /api/plaza/snapshot`, and the Host writes a PNG under the configured
output path (default `$DSH_HOME/plaza-snapshots`).

**How do I save a tab's configuration?**
In the editor panel head is the save row: the shared Plaza workspace path
and a **Save** button. The active tab's provider supplies its current
state via `registerSerialize` (falling back to the persisted record); Plaza
merges common metadata (provider/tab ids, label, saved time, and the editor
panel `open`/`width`) and POSTs it to `POST /api/plaza/config`, which writes
pretty-printed JSON into the current workspace. The workspace is set once in
Plaza settings; dependent views do not own save paths.

**How are new tabs named?**
Each provider type numbers its tabs from 0: **Workbench 0**, **Workbench 1**,
**Knowledge Graph 0**, and so on, based on the currently open tabs of that
type. Rename a tab by double-clicking its label in the Plaza header; empty names
are ignored and Escape cancels the edit. With a tab focused, `F2` opens the
same rename input.

**What is `tabs.json`?**
`$DSH_HOME/plaza-tabs.json` is a common JSON file Plaza maintains itself. It
mirrors the Tab Manager state: the `activeTabId` pointer and one entry per open
tab, each with its last saved `config` pointer. It is rewritten whenever tabs
change or a configuration is saved, so it stays correct across service re-launch
and page reload.

**Where are settings stored?**
Settings (`{ workspace, outputPath, fontSize }`) are stored in the storage unit
(`state.settings`), not in Config, so they can be changed from the in-viewport
settings page and survive across sessions.

**What is the Plaza workspace?**
It is a single host filesystem directory configured in Plaza settings. The
**Browse** button opens the same directory browser as the chat-session
workspace pane and writes the chosen folder into the setting. The Open dialog
starts there with a
**Workspace** shortcut. Ontology Documents uses it as its documents workspace,
Workbench saves card configurations there, and Knowledge Graph reads its graph
configuration files there; those config files can link raw RDF sources by
absolute path or by a path relative to the config file (for example raw sources
kept beside the workspace under `assets/`).

**Is the HTTP API authenticated?**
Yes. `/api/plaza` is a `webServer` route with the default `auth: 'required'`, so
it only answers the authenticated page; unauthenticated requests get 401.

## Known limitations

- English-only UI text (not routed through the client locale service).
- The editor width resets to its default on re-entering the Plaza view (it is
  component state, not persisted).
- No browser-side screenshot verification — live slot inspection is used instead.
- Snapshot output paths must be absolute host filesystem paths (`~` is not
  expanded).

## Troubleshooting

| Symptom | Likely cause / fix |
|---|---|
| Plaza tab missing | Plugin not enabled, or the client half didn't reload. Re-enable the row and hard-refresh. |
| Chat sidebar still says DSH Local Build | The client half didn't reload. Re-enable the `dsh-plaza` row, refresh, and confirm the browser title starts with `DSH Plaza`. |
| Plaza view is blank | A render error abdicated the `main` entry (check the console). The error boundary should show a message instead. |
| "Plaza is not available" | `plazaClient` failed to initialize (client service absent). Re-enable the row. |
| "No data providers" | No dependent plugin registered into `plazaClient`. Install one. |
| Tabs don't restore on re-entry | The persisted `state.tabs` is missing or stale; check the storage file and that `GET /api/plaza` returns the state. |
| Edits don't persist | Check `PUT /api/plaza/tab/:tabId` in the network tab and the storage file; the route must answer the authenticated page. |
| Snapshot is blank / fails | WebGL capture needs `preserveDrawingBuffer` or a provider `capture`; verify the toast error and the browser console. |
| Workbench image or card album doesn't render | DSH's browser Remote returns `readBytes` data as a `Blob`; older clients passed it to `TextDecoder`. Use the current build and hard-refresh. |
| `/api/plaza` returns 401 from curl | Expected — the route requires the session cookie; use the page, not curl. |

## Glossary

- **Bundle** — a DSH plugin package (`package.json` with `dsh.bundle.patch`).
- **Host half** — `index.js`, runs in the Node host process.
- **Client half / browser half** — `src/client.js`, runs in the Web page. The
  pure Workbench domain is the lazy `src/client.workbench.js` chunk.
- **Provider** — a dependent plugin's contribution: metadata + `transform` (Host)
  and `canvas`/`editor` (Client).
- **Tab** — one open data view instance (`{ id, providerId, label }`); its record
  is persisted in `records` keyed by the tab id.
- **`plaza` (Host service)** — the provider registry + persistence + route +
  snapshot writer.
- **`plazaClient` (client service)** — the client provider registry + fetch API.
- **`transform`** — the abstract data→corpora contract implemented by providers.
- **`capture`** — an optional provider-registered function that returns a PNG
  data URL, used by the snapshot button for reliable WebGL screenshots.
- **`serialize`** — an optional provider-registered function (via the
  `registerSerialize` prop) that returns the tab's full current configuration,
  used by the "Save configuration" button.
- **`tabs.json`** — `$DSH_HOME/plaza-tabs.json`, the common JSON mirror of the
  Tab Manager state (open tabs + active-tab pointer) that Plaza maintains.
- **Storage unit** — the `plaza` KV unit (`records`, `meta`, `state` tables)
  under the JSON backend (`$DSH_HOME/storages/plaza.json`).
- **`sidebar.panellist`** — the left-sidebar panel list (icon + label); Plaza
  no longer registers an entry there.
- **`main`** — the root-scoped central panel slot (keyed by panel id); Plaza
  registers its standalone page under the `plaza` key.
- **`sidebar.session.action`** — HOC around the New Session row, where Plaza
  adds the **Open Plaza** button.
- **`webServer`** — the Host HTTP carrier; Plaza registers `/api/plaza` on it.
