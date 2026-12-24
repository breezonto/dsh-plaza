# REQ-0 — Current requirements (Plaza)

> Current-state baseline. Detailed feature records live in `REQ-N.md`; retired
> or superseded records are summarized in [`ARCHIVE.md`](ARCHIVE.md). New
> requirements use the same format: summary, behaviour/acceptance criteria,
> design notes, and status.

## Functional requirements (current state)

| Area | Current behaviour |
|---|---|
| Base plugin | Host `plaza` service plus Client `plazaClient` registry; dependent plugins register a provider and a data view. The `transform(data) -> corpora` contract is exposed through the authenticated `/api/plaza` HTTP API, with persistence through the DSH storage backend. |
| Standalone surface | Full-width `main` panel in its own browser tab, opened by the icon-only **Open Plaza** button beside **New Session**; the left sidebar is hidden. The browser title is `DSH Plaza | <active tab name>`. |
| Tabs | Persisted tab manager (add, close, rename, reorder, active tab); new tabs are named `<provider> 0`, `<provider> 1`, … per type; no tab is auto-opened. Also maintains the shared `plaza-tabs.json` mirror. |
| Workspace shell | Plaza header, tab strip, preview canvas, foldable/resizable right-side editor overlay with rail, header-only editor toggle, provider top inset, constant 34px canvas gutter, and `--dsw-plaza-editor-overlap` for providers that adapt to the open panel. |
| Workbench | Built-in pan/zoom board: card-model albums, picture-card nodes, caption/provenance header and actions menu, OCR/picture overlays, multi-select/marquee, collapsible **Metadata**, four-language card text, and saved board configuration. |
| Open/save | Top-bar **Open** dialog searches the Host filesystem, starts in the Plaza workspace, imports card albums/images/JSON configurations, and supports drag/drop. Editor-head **Save** writes tab configuration JSON into the shared workspace. `registerSerialize` and `hideConfigSave` are provider hooks; explorer listings are ANSI-clean and alias-proof. |
| Shared workspace | One Plaza settings workspace is inherited by KGD documents, Workbench card configurations, KGV configurations, and the Open dialog. **Browse** uses the shared chat-session directory browser. |
| Cards and search | Plaza Card envelope with `CD` ids, metadata/relationships/data; reactive shared context; shared entity/Card search palette (Ctrl+Enter); right-panel order Card data → Metadata → Relationships & properties for Workbench and KGD. |
| Chat overlay | Embedded Conversation overlay in the standalone Plaza tab, reusing the shipped message scroll, composer, and session widgets. |
| Settings and snapshots | In-viewport settings (workspace, font size, snapshot output path) and PNG capture of the active view. Font size scales Plaza and dependent plugins. |
| Documentation | Architecture, development guide, card model, wiki, and this requirements folder. |

## Non-functional requirements

- **Zero build step:** plain JavaScript, no npm dependencies; the client half
  uses only the shared platform modules (`react` and `react-dom`).
- **Extensibility:** a dependent plugin adds one Host `registerProvider` call and
  one Client `plazaClient.register` call; Plaza's shell stays unchanged.
- **Robustness:** Plaza views are wrapped in an error boundary; client writes
  are serialized per provider.
- **Security:** `/api/plaza` keeps `auth: 'required'`; no anonymous data access.

## Constraints (imposed by DSH)

1. A static bundle cannot register a Typert Remote namespace, so Host↔Client
   data travels over the `webServer` HTTP route (`/api/plaza`), not a Remote.
2. Plaza is a keyed `main` panel opened from the sidebar; persistence goes
   through the Host storage backend.
3. Client cross-plugin services use `ctx.reflect.provide`, not `ctx.provide`.
4. A keyed slot entry that throws abdicates; Plaza's view is wrapped in an error
   boundary.
5. The JSON storage backend does not serialize concurrent writes; the client
   serializes writes per provider id.

## Open items / roadmap

- Future KGV semantic view of Cards and external (for example Wikidata)
  reconciliation (REQ-30, `docs/CARD_MODEL.md`).
- Route Plaza's visible text through the client locale service (multi-language).
- Persist the editor width across view re-entry.
- A first-party `dsh-plaza` Remote namespace (needs build tooling) to replace the
  custom HTTP route.
- Inject persisted corpora into agent context automatically.

## Convention for `REQ-N.md`

Each requirement file states at minimum: summary, behaviour/acceptance criteria,
design notes and constraints, and status.
