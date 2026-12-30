# Plaza — Development Guide

## Requirements

- DeepSeek Harness `^0.4.1-alpha.1`.
- A running DSH profile with the Web GUI (the plugin is a browser bundle).
- No build step: the bundle is plain JavaScript files.

## Install (local bundle)

1. Put this directory somewhere on disk.
2. In DSH: **Settings → Plugins → Add plugin**, choose this directory.
3. Or via the plugin manager: `install_bundle` with the directory as `target`.

## Debug loop (fast iteration)

The bundle is a local linked install, so file changes reload without a full
restart:

1. Edit `index.js`, `src/client.js`, `src/client.workbench.js`, `package.json`,
   locale files, or the patch.
2. Re-compose the plugin: `plugin_manager` `set_plugin`,
   `target: 'include:plaza'`, `enabled: true`. (`application: applied` is the
   authoritative signal.)
3. If only `src/client.workbench.js` changed, touch `src/client.js` so the
   entry rev bumps and the browser refetches the chunk.
4. Verify registration live: `cordis_inspect` → `Slots.listSubTree`,
   `{ root: 'main' }` (expect the keyed `plaza` entry) and
   `{ root: 'sidebar.panellist' }` (expect no Plaza entry). Check
   `{ root: 'sidebar.session.action' }` for `id: 'plaza-open'`, and confirm
   that `{ root: 'conversation.hero.frame' }`,
   `{ root: 'conversation.session.header.views.trailing' }`, and
   `{ root: 'conversation.session.header.utilities' }` have no Plaza entry.

If the browser page has not picked up the change, hard-refresh it (client HMR
only rebuilds while the dev watcher runs).

## Manual test checklist

1. From the chat browser tab, click the circular icon-only **Open Plaza**
   button beside **New Session** in the left sidebar. A new browser tab opens
   and selects the standalone Plaza main panel. The Plaza page has no left
   sidebar column (the chat tab keeps its normal sidebar). There is no
   **Plaza** entry in the sidebar panel list.
2. In the Plaza header, click **+**. A menu lists registered data views
   (**Workbench**, **3D models**, **Knowledge Graph**, **Ontology Documents**);
   choosing one opens a tab named `<type> 0`, then `<type> 1`, and so on. The
   data view's UI renders in this browser tab.
3. Close a tab with `×`; double-click a tab label (or focus it and press `F2`)
   to rename it; drag a tab label left/right to reorder it, then reload to
   confirm the new order persists.
4. Switch to another Session and return (or reload) — the tabs, order, active
   tab, and data are restored.
5. Click the editor-toggle icon in the Plaza header (right side) — the editor
   folds/unfolds without the rest of the Plaza page jittering; when folded, the
   collapsed right-edge **Editor** rail reopens it. Drag the editor's left edge
   to resize (240–720 px clamp).
6. Click the **camera** — a toast reports `Snapshot saved to <path>`; verify the
   PNG exists under the configured output directory (default
   `$DSH_HOME/plaza-snapshots`).
7. Click the **gear** — the settings page opens in the viewport; change the
   shared **Workspace** (**Browse** opens the same directory browser as the
   chat-session workspace pane and fills in the chosen folder), the
   **Font size**, and snapshot **Output path**; blur/Enter and confirm
   **Saved** appears; reopen to confirm they persisted.
8. Unauthenticated probe: `curl http://127.0.0.1:3080/api/plaza` returns 401
   (route exists, auth required).
9. Open a **Workbench** tab and use the **Open** button in the Plaza header
   actions (which starts in the shared workspace) to add/move/zoom images.
   Confirm the added images render their pixels (a bare filename placeholder
   means the browser Remote's Blob bytes were not handled). Then in the editor
   head use the **Save configuration** row to write a JSON file; confirm the
   toast reports a path inside the shared workspace and the file contains
   `images`, `view`, and the `editor` `{ open, width }` metadata. There is no
   per-tab path input or Browse control in the editor head.
10. After saving (and after adding/closing tabs), inspect
    `$DSH_HOME/plaza-tabs.json`: it lists the open tabs, the `activeTabId`
    pointer, and each tab's last `config` pointer.
11. In a Workbench tab, click **Open** in the Plaza header actions, search for a `cards.json`
    card-model album, and open it (drag/drop still works): every card appears as its own box
    with the page image, OCR text-block overlays, dashed sub-picture boxes,
    and caption. With `pocr album --cards picture`, boxes show the cropped
    illustration itself; click the footer to expand/collapse its text. Drag a
    box to move it, use the `T` toolbar button to toggle annotations, and
    Delete/Backspace (or the trash button) to remove the selected box. Reload
    the page to confirm the boxes and positions restore.
12. Select a board image or card: the editor panel shows its details and
    preview. The panel no longer contains a file tree; the file picker lives in
    the **Open** dialog. A card's top margin reads `<caption> [pageN]` at the
    left; its top-right `···` opens a menu with **Copy card ID**, **Copy card
    text** (when present), and **Delete card**. Copy actions show a notice;
    **Delete card** removes only that card. Classification remains in the
    details panel.
13. Shift/Ctrl-click several images/cards and drag one — the whole selection
    moves; Delete/Backspace or the trash removes the whole selection. Hold the
    right mouse button and drag a marquee over nodes to select them. Left-drag
    empty canvas to pan: the details panel must stay populated; a plain click on
    empty canvas clears it.
14. Select a card: the editor panel shows its preview, a **Metadata** section
    containing all fields, and the text. Click **Metadata** to collapse/expand
    it; the same section exists for selected board images.
15. In the **Text** section of a card's details, choose a language from the
    selector (only the four supported locales: `en-US`, `zh-Hans`, `ja-JP`,
    `es-ES`; default `en-US`). Focus another card: the same language remains
    selected. If that card has no translation for the language, the panel shows
    `The language selected not available now`; card footers remain in the
    original language. Refresh to confirm the selection persists.
16. In the original chat browser tab, confirm the chat has its normal default
    background: there is no Plaza workspace, View-row Plaza tab strip, chat
    header Plaza utility, **Show chat** / **Hide chat** toggle, or
    Ctrl+Enter Plaza toggle. Confirm the Plaza tab has no bottom-left composer
    button or embedded Conversation overlay. Reload the Plaza tab and confirm
    the `?plaza=1` URL selects Plaza again with its tabs restored.
17. Select a Workbench card: the editor panel is ordered **Card data → Metadata
    → Relationships & properties**; the last two expand/collapse. The card's
    top-left id is a `CD...` Card id, and the selected Workbench tab record's
    `cards[]` entries have `{ id, metadata, relationships, data }`.
18. Load a Workbench `cards.json` album, a KGV graph, and an Ontology Documents
    file. Press **Ctrl+Enter** in KGV, KGD, and Workbench: Plaza's shared
    palette opens with **All / Entities / Cards / Classes** filters and results
    from all loaded views. Selecting a Card in KGV adds/selects a node whose
    details show Card metadata and relationships; selecting a Card in KGD
    inserts the appropriate link; selecting a Workbench card selects it on the
    board.
19. Close a tab: its shared-context registrations are pruned (results no
    longer include its Cards/entities). Hide a tab by switching away: its
    registrations remain searchable from the other tab.

## Making a plugin depend on Plaza

### Host half (data / transform / persistence)

```js
export const inject = ['plaza']

export function apply(ctx) {
  const dispose = ctx.plaza.registerProvider({
    id: 'my-plugin',
    label: 'My data',
    description: 'A data view contributed to Plaza.',
    transform(data) {
      return `My data summary: ${JSON.stringify(data)}` // LLM-readable corpora
    },
  })
  ctx.effect(() => dispose, 'my-plugin: plaza provider')
}
```

### Browser half (canvas + editor)

```js
window.__ModuleLoader__.load({
  id: '@local/my-plugin',
  factory(require) {
    const React = require('react')
    const h = React.createElement

    function MyCanvas({ record, status, onChange, plaza, providerId, registerCapture, registerSerialize }) {
      // Optional: register a reliable capture for Plaza's snapshot button.
      React.useEffect(() => {
        if (typeof registerCapture !== 'function') return
        registerCapture(() => Promise.resolve('data:image/png;base64,...'))
        return () => registerCapture(null)
      }, [registerCapture])
      // Optional: register a serializer so Plaza's "Save configuration" button
      // captures the full current state (not just the persisted record).
      React.useEffect(() => {
        if (typeof registerSerialize !== 'function') return
        registerSerialize(() => ({ ...record, liveView: '...' }))
        return () => registerSerialize(null)
      }, [registerSerialize, record])
      return h('div', null, 'canvas preview of', record)
    }
    function MyEditor({ record, status, onChange, plaza, providerId }) {
      const data = record ?? {}
      return h('input', {
        value: data.name ?? '',
        onChange: (e) => onChange({ ...data, name: e.target.value }), // auto-persists
      })
    }

    return {
      inject: ['plazaClient'],
      apply(ctx) {
        ctx.plazaClient.register({ id: 'my-plugin', label: 'My data', canvas: MyCanvas, editor: MyEditor })
      },
    }
  },
})
```

And in `package.json`, add `"@local/dsh-plaza"` to `dsh.client.inject`.

### Cards and shared search (browser)

```js
// Create a Card (the id is generated by Plaza; do not invent CD ids).
const card = plaza.cards.create({
  metadata: { cardType: 'my-card', label: 'My card' },
  relationships: [{ predicate: 'dsh:references', target: { kind: 'card', id: 'CD00000001' } }],
  data: { text: 'custom data' },
})

// Register this tab's Cards and entities; pass tabId from the canvas props.
plaza.shared.register(`my-plugin:${tabId}`, {
  providerId: 'my-plugin',
  tabId,
  cards: [card],
  entities: [],
})

// Open Plaza's palette from Ctrl+Enter; adapt the result for this view.
const open = () => plaza.search.open({
  onSelect: (result) => {
    if (result.kind === 'card') insertCardReference(result.card)
    else if (result.kind === 'entity' || result.kind === 'class') insertEntityReference(result)
  },
})
```

Registration is not disposed when a tab is hidden; Plaza prunes sources when
the tab is closed. A Card always has `{ id, metadata, relationships, data }`;
see [`CARD_MODEL.md`](CARD_MODEL.md) for the full contract.

## Coding rules

- The entry and each package-local chunk are separate
  `window.__ModuleLoader__.load` factories; keep each self-contained. Only the shared platform modules
  (`require('react')`, plus `require('react-dom')` for card action menu
  portals) are allowed.
- Pure Workbench data logic belongs in `src/client.workbench.js`; keep that
  chunk React-free and load it with `require.async('./client.workbench.js')`
  from the entry. Touch `src/client.js` after chunk-only changes.
- DSH's browser `workspaceFiles.readBytes` returns `value.data` as a `Blob`
  (the Host returns a `Uint8Array`). Decode text through the Workbench chunk's
  `decodeWorkspaceText` helper; never call `TextDecoder.decode(value.data)`
  directly. Image consumers keep raw bytes and build the object URL.
- Register resources inside `apply`/the Service constructor via
  `ctx.effect(...)` and return disposers.
- Build all markup with `React.createElement` (no JSX) and the theme tokens
  (`var(--dsw-alias-*)`).
- The Host Service is the default export; do not mix a function `apply` with a
  default-export Service in the same file.
- Wrap Plaza views in an error boundary; a throwing keyed slot entry can retire
  its cell and blank the surface.
- Keep tab ids path-safe (`[a-zA-Z0-9_-]+`); they become storage record keys.
- Tab state belongs to the module-level `plazaTabStore`; use
  `usePlazaTabState()` and the store operations instead of adding another
  component-local tab array.
- The standalone `main` panel (`key: 'plaza'`) is registered; do not
  re-register the retired chat-session background extension points or a Plaza
  chat overlay.
- The **Open Plaza** button belongs in `sidebar.session.action` and must
  render the owner's `children` once before its own circular icon-only
  control; it opens `?plaza=1` in a new browser tab. While the Plaza main
  panel is active, hide the shell's left sidebar column via
  `html[data-plaza-surface]` and the marked AppFrame wrappers; do not unmount
  the sidebar. The Plaza header owns the tab strip and the four action
  buttons.

## Useful verification facts

- `cordis_inspect` (Host) `Runtime.getVersion` → the running DSH version.
- `cordis_inspect` (Host) `Service.listService` → the service directory.
- `cordis_inspect` (Client) `Slots.listSubTree` → live slot occupants.
- `cordis_inspect` (Client) `Theme.listTokens` → theme token names.
- Storage unit on disk: `$DSH_HOME/storages/plaza.json`.
- Default snapshot output: `$DSH_HOME/plaza-snapshots`.
- Default configuration output: the current Plaza workspace
  (`$DSH_HOME/plaza-workspace` when not set).
- Shared tab-state mirror: `$DSH_HOME/plaza-tabs.json`.
