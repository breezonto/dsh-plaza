# REQ-22 — standalone Plaza browser tab

## Summary

Move Plaza and its dependent plugins' UI out of the chat-session background.
Add an **Open Plaza** button beside **New Session** that opens the Plaza
surface in a new browser tab, and render Plaza's provider tabs and their UI in
that tab instead.

## Motivation

Plaza and the Conversation compete for one surface when Plaza is the chat
background: the chat overlay hides Plaza, Plaza's tabs share the Conversation
View row, and chat-header controls must be disabled while Plaza owns the
workspace. Separating the two surfaces into browser tabs lets the Conversation
stay a normal chat and gives Plaza a dedicated full-size workspace for its
data-view tabs and provider UI. This supersedes REQ-15/REQ-16/REQ-18/REQ-20's
background arrangement while keeping the embedded Conversation overlay from
REQ-14.

## Behaviour

- The left sidebar renders a circular, icon-only **Open Plaza** button
  horizontally beside the **New Session** control in both the expanded sidebar
  and the collapsed rail (the label lives in its tooltip/accessible name).
  Clicking it opens the current DSH page with `?plaza=1` in a new browser tab.
- The new tab selects Plaza as its main panel and hides the shell's left
  sidebar column, so the Plaza page contains no left panel and uses the full
  window width. The chat tab keeps its normal sidebar.
- The Plaza page has its own
  header with the title, data-view tab strip (add, close, rename, reorder),
  and the **Open**, **Snapshot**, **Settings**, and editor-toggle actions.
- Dependent plugins that register into `plazaClient` (Workbench, KGV,
  Babylon, Ontology Documents) render their tabs and canvas/editor UI in that
  same browser tab.
- The chat session no longer renders Plaza as its background. It has no Plaza
  tab strip in the Conversation View row, no Plaza header utilities, no
  **Show chat** / **Hide chat** toggle, and no Ctrl+Enter Plaza toggle.
- Plaza's own tab state, records, settings, snapshot writer, and `/api/plaza`
  route are unchanged; the module-level tab store keeps only the tab list,
  active-tab pointer, and boot flag.
- The embedded Conversation overlay (composer toggle, session selector, scroll
  control) remains available inside the standalone Plaza page.

## Design notes / constraints

- Register a keyed `main` panel (`key: 'plaza'`) that renders `PlazaView`
  with the `plaza.chat.conversation` child slot and `retainSession` injection.
- Register a `sidebar.session.action` HOC occupant (`id: 'plaza-open'`,
  order `0`) that renders the owner's `children` (the New Session control)
  before the circular icon-only **Open Plaza** button.
- The Open Plaza button must preserve the current query string when adding
  `?plaza=1` (remote-connection tokens) and open with
  `noopener,noreferrer`.
- On load, if the query has `plaza=1`, call
  `ctx.layout.selectPanel('plaza')` after the `main` panel is registered. This
  requires injecting `layout`; no DSH core change is required.
- While the active main panel is `plaza`, set `html[data-plaza-surface]` and
  mark the AppFrame frame/sidebar wrappers from `PlazaPage`'s layout effect;
  Plaza's stylesheet hides the sidebar column, drawer mask, leading seat, and
  sidebar drag handle and forces the frame grid to a center-only
  `0px minmax(0px, 1fr) 0px`. The sidebar stays mounted.
- Remove the `conversation.hero.frame`,
  `conversation.session.header.views.trailing`, and
  `conversation.session.header.utilities` registrations and all
  background-only CSS/state.

## Acceptance criteria

- [x] The circular icon-only **Open Plaza** button appears beside **New
  Session** and opens a new browser tab on the Plaza main panel.
- [x] The new tab is selected through `?plaza=1`.
- [x] The Plaza page hides the left sidebar; the chat tab keeps its sidebar.
- [x] Plaza's header shows the provider tab strip and all four action buttons.
- [x] Dependent plugins' registered tabs and UI render in the Plaza browser
  tab.
- [x] The chat session has no Plaza background, tabs, utilities, hide toggle,
  or Ctrl+Enter binding.
- [x] Tab state, records, settings, snapshots, and `/api/plaza` are unchanged.
- [ ] Visual confirmation in the running GUI.

## Status

in-progress (implementation complete; awaiting visual confirmation)
