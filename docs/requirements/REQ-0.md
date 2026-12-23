# REQ-0 — Baseline requirements (Plaza)

> This is the baseline requirements document. New requirements are added as
> `REQ-1.md`, `REQ-2.md`, … in this folder, one file per requirement/feature,
> edited by hand as the plugin evolves. Update the status in this file as work
> lands; `REQ-N.md` files capture *proposals*, not necessarily done work.

## Functional requirements (current state)

| # | Requirement | Status |
|---|---|---|
| 1 | Base plugin: a package other plugins depend on (Host `plaza` service + Client `plazaClient` registry). | ✅ |
| 2 | Provide the abstract interface to transform/extract a provider's data into LLM-readable text (corpora); the implementation lives in the dependent plugin. | ✅ |
| 3 | Plaza renders as a standalone, full-width `main` panel in its own browser tab (the shell's left sidebar is hidden there), opened by the circular icon-only **Open Plaza** button beside **New Session**; it has no left-sidebar panel entry and does not render behind a Conversation. | ✅ (REQ-22) |
| 4 | Plaza workspace layout in its browser tab: a Plaza header with data-view tabs, a preview canvas, and a foldable right-side editor (overlay). | ✅ (REQ-22) |
| 5 | Persist each provider's data and metadata, accessible across multiple chat sessions (DSH storage backend). | ✅ |
| 6 | Docs in `docs/` plus this `requirements/` folder. | ✅ |
| 7 | Resizable editor: the right sidebar resizes to fit its widgets (no horizontal overflow) and can be dragged by its left edge. | ✅ |
| 8 | Save the active tab's configuration to a JSON file (Input Box | Browse Path | Save Button in the editor head), with a unified `registerSerialize` interface for dependent plugins. | ✅ |
| 9 | Maintain a shared `tabs.json` recording the open tabs and the active-tab pointer across re-launch and reload. | ✅ |
| 10 | Render OCR card-model albums (`cards.json`) on the Workbench board, one isolated box per card, with image, OCR text-block overlays, sub-picture overlays, and caption. | ✅ |
| 11 | Reorder Plaza tabs by dragging a tab label left or right; the new order persists. | ✅ |
| 12 | Multi-select Workbench nodes with Shift/Ctrl-click or a right-drag marquee, move or delete them together, preserve selection while panning (clear on empty click), and keep the top-bar Open control icon-only with a tooltip. | ✅ |
| 13 | Group all Workbench detail-panel node fields into a foldable **Metadata** section. | ✅ |
| 14 | Workbench detail panel offers a global language selector with exactly four card-model locales (no Original option), persisting the choice and showing the unavailable message for missing translations. | ✅ |
| 15 | New tabs default to `<provider> 0`, `<provider> 1`, … per type; tab renaming happens only via the top-bar tab (double-click or F2). | ✅ |
| 16 | Reuse the shipped Conversation message scroll and composer in the standalone Plaza workspace (bottom-left composer toggle, session selector, scroll toggle, and opaque message-scroll overlay). | ✅ (retained by REQ-22) |
| 17 | Render Plaza behind an active Conversation with Plaza tabs in the Conversation View row, Plaza chat-header utilities, and a chat-overlay toggle. | Retired (REQ-22) |
| 18 | Each Workbench card's top margin shows `caption [pageN]` on the left and a `···` card actions menu on the right (copy ID/text, delete); classification remains in the details panel. | 🚧 |
| 19 | Ctrl+Enter toggles the chat overlay when Plaza is the active background, outside editable controls and open menus/dialogs; the chat composer's Ctrl+Enter send/steer binding is preserved. | Retired (REQ-22) |
| 20 | Add a circular icon-only **Open Plaza** button beside **New Session** that opens a new browser tab on the standalone Plaza panel (left sidebar hidden), where dependent plugins' data-view tabs and UI render. | ✅ (REQ-22) |
| 21 | The right-side editor is folded/unfolded only from the Plaza header (no in-panel fold button); when folded, the right-edge Editor rail reopens it. | ✅ (REQ-23) |
| 22 | The Plaza canvas keeps a constant 34px right gutter in both editor states so provider content (especially the centered document editor) does not resize/jitter when the right-side editor toggles. | ✅ (REQ-24) |
| 23 | The right-side editor panel and rail can start below a provider-reported top inset, so they do not cover a provider's tab bar. | ✅ (REQ-25) |
| 24 | A Plaza settings font-size value scales Plaza and all dependent plugin UI text. | ✅ (REQ-26) |

## Non-functional requirements

- **Zero build step:** plain JavaScript, no npm dependencies; the client half
  uses only the shared platform modules (`require('react')` and
  `require('react-dom')` for card menu portals).
- **Extensibility:** a dependent plugin adds one Host `registerProvider` call and
  one Client `plazaClient.register` call; Plaza's tab/canvas/editor shell is
  unchanged.
- **Robustness:** Plaza views are wrapped in an error boundary; client writes
  are serialized per provider so rapid edits cannot land out of order.
- **Security:** the `/api/plaza` route keeps `auth: 'required'` (no anonymous
  access to data).

## Constraints (imposed by DSH)

1. **A static bundle cannot register a Typert Remote namespace** — so the
   Host↔Client data path is a `webServer` HTTP route (`/api/plaza`), not a Remote.
2. **Plaza is a keyed `main` panel opened from the sidebar** — it mounts
   through `main` (`key: 'plaza'`) and adds its **Open Plaza** action through
   the `sidebar.session.action` HOC; persistence goes through the Host storage
   backend.
3. **Client cross-plugin services use `ctx.reflect.provide`** — `ctx.provide`
   only reaches a plugin's own subtree.
4. **A keyed slot entry that throws abdicates** — the Plaza view is wrapped in an
   error boundary so a crash does not blank the panel.
5. **The JSON storage backend does not serialize concurrent writes** — the client
   serializes `put` per provider id.

## Roadmap (not implemented)

- Route the Plaza view's visible text through the client locale service (multi-language).
- Persist the editor width across view re-entry.
- A first-party `dsh-plaza` Remote namespace (needs build tooling) to replace the
  custom HTTP route.
- Inject persisted corpora into agent context automatically.

## Convention for `REQ-N.md`

Each future requirement file should state, at minimum:

- **Summary** — one line.
- **Motivation** — why.
- **Acceptance criteria** — checkable outcomes.
- **Design notes / constraints** — anything DSH-specific.
- **Status** — proposed / in-progress / done / blocked.
