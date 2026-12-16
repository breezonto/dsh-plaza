# Plaza — Development Guide

## Requirements

- DeepSeek Harness `^0.2.3-alpha.2`.
- A running DSH profile with the Web GUI (the plugin is a browser bundle).
- No build step: the bundle is plain JavaScript files.

## Install (local bundle)

1. Put this directory somewhere on disk.
2. In DSH: **Settings → Plugins → Add plugin**, choose this directory.
3. Or via the plugin manager: `install_bundle` with the directory as `target`.

## Debug loop (fast iteration)

The bundle is a local linked install, so file changes reload without a full
restart:

1. Edit `index.js`, `client.js`, `package.json`, locale files, or the patch.
2. Re-compose the plugin: `plugin_manager` `set_plugin`,
   `target: 'include:plaza'`, `enabled: true`. (`application: applied` is the
   authoritative signal.)
3. Verify registration live: `cordis_inspect` → `Slots.listSubTree`,
   `{ root: 'main' }` (expect an `active` `plaza` key) and
   `{ root: 'sidebar.panellist' }` (expect an `active` occupant with
   `id: 'plaza'`, `order: 9`). For the chat-session integration, also check
   `{ root: 'conversation.hero.frame' }` (expect `id: 'plaza-background'`) and
   `{ root: 'conversation.session.header.views.trailing' }` (expect
   `id: 'plaza-tabs'`). Also check
   `{ root: 'conversation.session.header.utilities' }` (expect
   `id: 'plaza-utilities'`, `order: -11`, immediately before `session-panel`).
   The trailing slot and the `variant`/`phase` owner props on
   `conversation.hero.frame` require the DSH build from this branch.

If the browser page has not picked up the change, hard-refresh it (client HMR
only rebuilds while the dev watcher runs).

## Manual test checklist

1. Click **Plaza** in the left sidebar (between Corpora and Automation tasks).
2. Click `+` → a menu lists registered data views (**3D models**, **Knowledge
   Graph**); choosing one opens a tab named `<type> 0`, then `<type> 1`, and so
   on. There is no tab-name field in the right panel.
3. Close a tab with `×`; double-click a tab label (or focus it and press `F2`)
   to rename it; drag a tab label left/right to reorder it, then reload to
   confirm the new order persists.
4. Leave Plaza (open a chat session) and return — the tabs, order, active tab,
   and data are restored.
5. Click the editor-toggle icon (top bar, right) — the editor folds/unfolds;
   drag its left edge to resize (240–720 px clamp).
6. Click the **camera** — a toast reports `Snapshot saved to <path>`; verify the
   PNG exists under the configured output directory (default
   `$DSH_HOME/plaza-snapshots`).
7. Click the **gear** — the settings page opens in the viewport; change the
   **Output path**, blur/Enter, and confirm **Saved** appears; reopen to confirm
   it persisted.
8. Unauthenticated probe: `curl http://127.0.0.1:3080/api/plaza` returns 401
   (route exists, auth required).
9. Open a **Workbench** tab, use the top-bar **Open** button to add/move/zoom
   images, then in the editor head use the **Save configuration** row (Input
   Box | Browse | Save) to write a JSON file;
   confirm the toast reports the path and the file contains `images`, `view`,
   and the `editor` `{ open, width }` metadata. The **Browse** button lists
   folders and fills the input.
10. After saving (and after adding/closing tabs), inspect
    `$DSH_HOME/plaza-tabs.json`: it lists the open tabs, the `activeTabId`
    pointer, and each tab's last `config` pointer.
11. In a Workbench tab, click **Open** in the top bar, search for a `cards.json`
    card-model album, and open it (drag/drop still works): every card appears as its own box
    with the page image, OCR text-block overlays, dashed sub-picture boxes,
    and caption. With `pocr album --cards picture`, boxes show the cropped
    illustration itself; click the footer to expand/collapse its text. Drag a
    box to move it, use the `T` toolbar button to toggle annotations, and
    Delete/Backspace (or the trash button) to remove the selected box. Reload
    the page to confirm the boxes and positions restore.
12. Select a board image or card: the right-side panel shows its details and
    preview. The panel no longer contains a file tree; the file picker lives in
    the top-bar **Open** dialog.
13. Shift/Ctrl-click several images/cards and drag one — the whole selection
    moves; Delete/Backspace or the trash removes the whole selection. Hold the
    right mouse button and drag a marquee over nodes to select them. Left-drag
    empty canvas to pan: the details panel must stay populated; a plain click on
    empty canvas clears it.
14. Select a card: the right panel shows its preview, a **Metadata** section
    containing all fields, and the text. Click **Metadata** to collapse/expand
    it; the same section exists for selected board images.
15. In the **Text** section of a card's details, choose a language from the
    selector (only the four supported locales: `en-US`, `zh-Hans`, `ja-JP`,
    `es-ES`; default `en-US`). Focus another card: the same language remains
    selected. If that card has no translation for the language, the panel shows
    `The language selected not available now`; card footers remain in the
    original language. Refresh to confirm the selection persists.
16. Click the composer button at the canvas bottom-left: the Conversation opens
    with the real composer, the **Session** selector, and the **Show scroll** /
    **Hide scroll** button next to it. Click **Hide scroll**: the message scroll
    disappears and the canvas becomes interactive; click **Show scroll** to
    restore the opaque scroll overlay. Pick another session and confirm the
    conversation switches. Hide the composer with the bottom-left button and
    confirm the scroll and selector also disappear.
17. With at least one Plaza tab, press **Hide chat** in the chat header
    immediately left of the Session-panel toggle: the transcript and composer
    disappear while the chat header and the shared View/Plaza tab row stay,
    the Plaza canvas becomes interactive, and the four Plaza action buttons
    appear to the left of the toggle (the background Plaza no longer renders
    its own top bar).
    Press **Show chat** to restore the overlay; the chat scroll position should
    survive (the chat is hidden, not unmounted) and the transcript should sit
    on the added readability veil over the Plaza background. Remove every Plaza
    tab and confirm the Conversation returns to its default background; add a
    tab again and confirm the hidden state does not come back by itself. In the
    header, confirm **Chat**, **Trajectory**, the **...** launcher, and the
    Plaza tabs share one row, with the Plaza strip right-aligned at the far
    right and the add button immediately before the tabs, so the header shows
    only the title row and that tab row. The Plaza tabs should use the same
    label type and selected underline as Chat/Trajectory, with a violet
    selected accent, each close glyph should match its tab's color, and the
    chat toggle should match the neighboring header utilities in size and
    neutral color.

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

## Coding rules

- The client half is a single `window.__ModuleLoader__.load` factory; keep
  everything inside it. Only the shared platform modules
  (`require('react')`, plus `require('react-dom')` for the header action
  portal) are allowed.
- Register resources inside `apply`/the Service constructor via
  `ctx.effect(...)` and return disposers.
- Build all markup with `React.createElement` (no JSX) and the theme tokens
  (`var(--dsw-alias-*)`).
- The Host Service is the default export; do not mix a function `apply` with a
  default-export Service in the same file.
- Keep the `main` panel root at `height: 100%`/`flex: 1` so it fills the column.
- Wrap the page in an error boundary (a keyed `main` entry that throws blanks
  the whole panel).
- Keep tab ids path-safe (`[a-zA-Z0-9_-]+`); they become storage record keys.
- Tab state belongs to the module-level `plazaTabStore`; use
  `usePlazaTabState()` and the store operations instead of adding another
  component-local tab array.
- `PlazaView`'s `background` variant must never enable the REQ-14 embedded
  chat overlay; that path is the foreground chat on the standalone panel.
- The background Plaza must not render its own top bar. Its four action
  buttons go through `plazaHeaderActionsHost` into the chat header's
  `plaza-utilities` entry, which must stay ordered below the `-10`
  `session-panel` entry so the chat toggle sits immediately left of the
  Session-panel toggle.

## Useful verification facts

- `cordis_inspect` (Host) `Runtime.getVersion` → the running DSH version.
- `cordis_inspect` (Host) `Service.listService` → the service directory.
- `cordis_inspect` (Client) `Slots.listSubTree` → live slot occupants.
- `cordis_inspect` (Client) `Theme.listTokens` → theme token names.
- Storage unit on disk: `$DSH_HOME/storages/plaza.json`.
- Default snapshot output: `$DSH_HOME/plaza-snapshots`.
- Default configuration output: `$DSH_HOME/plaza-configs`.
- Shared tab-state mirror: `$DSH_HOME/plaza-tabs.json`.
