# REQ-0 — Current requirements (Plaza)

> This is the sole requirements record for `dsh-plaza`. It describes current
> behavior, not a changelog; earlier feature records remain in git history.
> Update this file in place when behavior changes.

## Functional requirements (current state)

| Area | Current behaviour |
|---|---|
| Base plugin | Host `plaza` service plus Client `plazaClient` registry. Dependent plugins register a data view and a Host provider; `transform(data) -> corpora` is exposed through the authenticated `/api/plaza` HTTP API. Tabs, records, metadata, and settings persist through the DSH storage backend. |
| Standalone surface | A full-width `main` panel in its own browser tab, opened by the circular icon-only **Open Plaza** button beside **New Session**. The left sidebar is hidden there; the chat session has no Plaza background, tab strip, or header controls. The browser title is `DSH Plaza | <active tab name>`. |
| Chat-shell branding | While the plugin is enabled, the left sidebar brand reads **DSH Plaza** and the chat shell's browser title is always `DSH Plaza | Workspaces`, regardless of the open session or global panel (the standalone `library` panel is the exception: `dsh-library` owns that tab's `DSH Plaza | Library` title). Disabling the plugin restores the shell's brand and title; the standalone Plaza page keeps its own `DSH Plaza | <active tab name>` title. |
| Tabs | Persisted tab manager: add (`+`), close (`×`), rename (double-click/F2), reorder by drag, and active-tab restoration. New tabs are named `<provider> 0`, `<provider> 1`, … per type; no tab auto-opens. `$DSH_HOME/plaza-tabs.json` mirrors the open tabs and their last config pointers. |
| Workspace shell | Plaza header, tab strip, preview canvas, foldable/resizable right-side editor panel with its rail, header editor toggle, provider top inset, constant 34px canvas gutter, and `--dsw-plaza-editor-overlap` for providers that adapt to the open panel. |
| Workbench | Built-in pan/zoom board (the default `+` entry): card-model album import, picture-card nodes, OCR/picture overlays, caption/provenance header and actions menu, multi-select/marquee, collapsible **Metadata** and **Relationships & properties**, four-language card text, image nodes, and saved board configuration. |
| Open/save | The Plaza header **Open** dialog searches the Host filesystem, starts in the shared Plaza workspace, imports card albums/images/JSON configurations, and accepts drag/drop; explorer listings are ANSI-clean and alias-proof. Editor-head **Save** writes tab configuration JSON into the shared workspace. `registerSerialize` and `hideConfigSave` are provider hooks. |
| Shared workspace | One Plaza settings workspace is inherited by KGD documents, Workbench card configurations, KGV configurations, and the Open dialog. **Browse** uses the shared chat-session directory browser. A dependent plugin does not keep its own work-directory setting. |
| Composer file references | The Plaza workspace is mounted into the message composer's `@` → **Files & folders** menu as one folder. Empty queries offer the workspace folder itself; pressing Tab (or using the drill affordance) lists one directory level at a time, and path queries (relative or absolute) also list one level. Plaza does not flatten or fuzzy-search nested files into the global completion. Plaza candidates use absolute paths and are appended to the Session candidates, with duplicates removed when the roots overlap. Hidden entries, excluded directories, and symbolic-link traversal are not exposed. The mount follows the current workspace setting. |
| Cards and search | Plaza owns the Card envelope with `CD` ids, metadata/relationships/data; `plaza.shared` is the reactive entity/Card registry and keeps hidden tabs' payload while pruning closed tabs; the shared search palette is opened with Ctrl+Enter and offers All / Entities / Cards / Classes. |
| Settings and snapshots | In-viewport settings for workspace path, font size (10–18 px, default 13, scaling Plaza and dependents), and snapshot output path. The camera button captures the active view as a PNG. |
| Host file references | `host/file-reference.js` wraps the active DSH `fileReferences` provider while `dsh-plaza` is active and restores it on unload. The wrapper is the only way to add a second workspace because DSH's file-reference service has one provider. |
| Documentation | README, architecture, development guide, card model, wiki, and this requirements file. |

## Non-functional requirements

- **Zero build step:** plain JavaScript. The Client half uses only React and
  ReactDOM as shared platform modules; data-view libraries load by dynamic
  import from pinned CDN URLs.
- **Extensibility:** a dependent plugin adds one Host provider registration and
  one Client data-view registration; Plaza's shell stays unchanged.
- **Robustness:** Plaza views are wrapped in an error boundary; client writes
  serialize through one promise chain; a failed file-reference enhancement
  leaves the Session's own candidates intact.
- **Security:** `/api/plaza` keeps `auth: 'required'`; file-reference candidates
  are advisory paths and never read or attach file contents.

## Constraints (imposed by DSH)

1. A static bundle cannot register a Typert Remote namespace, so Host↔Client
   data uses the `webServer` HTTP route (`/api/plaza`), not a Remote.
2. Plaza is a keyed `main` panel with no chat-session background; persistence
   goes through the Host storage backend.
3. Client cross-plugin services use `ctx.reflect.provide`, not `ctx.provide`.
4. A keyed slot entry that throws during render abdicates; Plaza wraps views in
   an error boundary.
5. The JSON storage backend does not serialize concurrent writes; the client
   serializes all mutating requests through one promise chain.
6. DSH's `fileReferences` service is single-provider. Plaza wraps the mounted
   provider's `list` instead of registering a competing service, and must
   restore that method when Plaza unloads or the provider reloads.
7. DSH's browser `workspaceFiles.readBytes` returns `value.data` as a `Blob`
   (the Host side is a `Uint8Array`). Workbench decodes text through its
   Blob-aware `decodeWorkspaceText` chunk helper and passes image bytes
   straight to the object-URL hook; `TextDecoder.decode` cannot consume a Blob.

## Open items / roadmap

- Future KGV semantic view of Cards and external reconciliation (for example
  Wikidata); see `docs/CARD_MODEL.md`.
- Route Plaza's visible text through the client locale service (multi-language).
- Persist the editor width across view re-entry.
- A first-party `dsh-plaza` Remote namespace (needs build tooling) to replace
  the custom HTTP route.
- Inject persisted corpora into agent context automatically.
