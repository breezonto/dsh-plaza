# REQ-15 — Plaza as the chat-session background

## Summary

Turn Plaza into the surface behind a normal Conversation: the chat content
overlays the Plaza workspace, Plaza's tabs move into the chat header, and a
header toggle hides or shows the chat overlay. The standalone Plaza panel keeps
working for now.

## Motivation

The long-term integration removes the separate Plaza sidebar entry. A chat
session should use the open Plaza tabs as its workspace, while the Conversation
remains the place where the user talks to the agent. This step introduces that
composite surface without deleting the old panel.

## Behaviour

- While the current Session is active and at least one Plaza tab is valid, the
  Conversation body renders the Plaza workspace behind the chat content. The
  chat transcript and composer remain the foreground overlay, so the Plaza
  canvas shows through them.
- With no valid Plaza tab, the Conversation keeps its normal default
  background and the Plaza overlay is not rendered.
- The Plaza tab strip, its add menu, and its drag/rename/close interactions are
  rendered at the right end of the Conversation View tab row, after **Chat**,
  **Trajectory**, and the **...** More launcher. The add button sits
  immediately before the Plaza tabs. They operate on the same persisted tab
  set as the standalone Plaza panel, and their registration keeps that row
  mounted even with a single View.
- The Plaza tabs use the Conversation View tab typography and active-underline
  treatment instead of the standalone panel's rounded active pill. A selected
  (open) Plaza tab uses a violet accent so it remains distinct from the blue
  selected Chat tab; its close glyph uses the same color as its tab. The
  chat-overlay toggle and the four Plaza header actions share the same 28px
  icon-button footprint and neutral color as the neighboring chat header
  utilities; the chat toggle has no blue active state.
- The Plaza background no longer renders its own top bar. Its four action
  buttons (**Open**, **Snapshot**, **Settings**, and the editor toggle) moved
  to the right-side utilities of the chat header. They appear while the Plaza
  surface is revealed (the chat overlay is hidden); the chat header's right
  side also carries the **Show chat** / **Hide chat** toggle immediately to the
  left of the Session-panel toggle. The separate Plaza top bar and its mark are
  gone; the Plaza tabs share the existing Conversation View tab row, so the
  header stays at two rows.
- The chat-overlay toggle keeps the header visible, hides the transcript and
  composer while preserving their mounted state, and hides the Conversation
  View tabs and their More launcher while keeping the shared tab row and its
  Plaza tabs visible. It makes the Plaza workspace interactive (canvas,
  editor, and Plaza actions). The chat header and Plaza tab row stay usable
  throughout. The toggle appears only while the Plaza background is active
  for the current Session.
- An additional full-area readability veil sits between the Plaza workspace and
  the chat overlay, under the existing chat scrim. The two layers make the
  backdrop nearly opaque so transcript text does not mix with background
  images; the Plaza remains faintly visible and the veil is absent while the
  chat is hidden.
- The chat overlay visibility applies only while the Plaza background is
  active. Its hidden state is kept per Session while valid tabs exist
  (switching Session or main panel preserves it); removing the last valid tab
  clears it so the chat returns visible. A session without an active Plaza tab
  always shows the chat overlay.
- The Plaza tab strip's add button stays available in the View tab row with no
  open tabs so a tab can be added; only the background falls back to the
  default.
- Blank/home Sessions do not render the View/Plaza tab row and keep the default
  background.
- The standalone Plaza panel and its existing embedded Conversation overlay
  (REQ-14) are unchanged in behaviour.

## Design notes / constraints

- The plugin registers a root-scoped HOC on
  `conversation.hero.frame`. The HOC passes embedded Plaza chat occurrences
  through untouched and wraps every main occurrence in a stable stage; the
  background itself renders only in the active phase with a valid tab. The
  owner props were extended with `variant` and `phase` for this distinction.
- A new root-scoped list slot,
  `conversation.session.header.views.trailing`, renders after the Conversation
  View tabs and their More launcher. The header asks the slots service whether
  it has registrations (`entryTrailing`), so its presence keeps the View tab
  row mounted even with a single View.
- The trailing Plaza tab strip overrides the standalone tab chrome so its
  labels match the View tabs' 13px/500 text, tertiary inactive color, and 2px
  selected underline. Its horizontal scroller carries the negative vertical
  margin that keeps the View row at 25px while allowing the tab's 35px hit
  target and underline to fit. The selected underline uses the violet
  `--dsw-alias-state-done-primary` token; each close glyph follows its tab
  label's color. The trailing tab bar is a right-aligned group whose add button
  precedes the Plaza tabs; the standalone panel keeps its original tabs-first
  order. The chat toggle and the portaled Plaza actions use the header
  utilities' 28px square, 8px radius, and neutral icon color.
- A module-level tab store in `client.js` is the single source of truth for the
  tab list, active-tab pointer, boot flag, background availability, and
  chat-overlay state. `PlazaView`, the standalone tab strip, and the View-row
  trailing component all subscribe to it, and its mutating operations write
  through the existing `/api/plaza` state route.
- The background Plaza view is the same `PlazaView` in a `background` variant.
  It disables the REQ-14 embedded chat path and uses the shared tab store. It
  renders no Plaza header of its own when in the background; its four action
  buttons are portaled into a host in the chat header utilities with
  `react-dom` while the chat is hidden. The host is a separate
  `conversation.session.header.utilities` entry ordered `-11`, so the chat
  toggle sits immediately left of the `-10` Session-panel toggle. When
  the chat overlay is visible, the background workspace is `inert` and the chat
  content is wrapped in a semi-transparent Plaza dimming scrim. When the chat is
  hidden, the wrapper is `visibility: hidden` and `opacity: 0` with pointer
  events disabled (not `display: none`) so scroll and widget state survive,
  the workspace becomes
  interactive and the Plaza editor becomes usable. The content-width handles
  are hidden through an attribute on the active Conversation's content while
  the chat overlay is hidden; the title row and the shared View/Plaza tab row
  stay visible throughout.
- The main Conversation occurrence always renders a stable stage wrapper. While
  the Plaza background is inactive the wrapper and chat surface are
  `display: contents`, keeping the scroll body at its original flex position.
  Activating or deactivating the background therefore never remounts the chat
  subtree.
- The chat overlay hidden flag is local in-memory state, not storage schema.
- `react-dom` is a shared platform module in the Client module table; it is
  used only for the header action portal.
- This branch intentionally keeps the Plaza sidebar entry and the old Plaza
  panel.

## Acceptance criteria

- [x] An active Session with a valid Plaza tab shows Plaza behind the chat
  transcript; without one the default background is used.
- [x] The Plaza tab strip is right-aligned in the Conversation View tab row,
  after Chat, Trajectory, and More, with its add button immediately before the
  tabs; the header stays at two rows and the tab set is shared with the
  standalone Plaza panel.
- [x] Plaza tabs visually match the Conversation View tabs, the selected Plaza
  tab uses a distinct violet accent, each close glyph matches its tab, and the
  chat-overlay toggle matches the neighboring header utilities in size and
  color.
- [x] A header toggle hides and restores the chat overlay without unmounting
  the chat content and without hiding the chat header.
- [x] Hiding the chat hides the Conversation View tabs and More while the
  shared row and Plaza tabs stay; the hidden state is kept per Session until
  the last valid tab is removed.
- [x] The Plaza background top bar is gone, the four Plaza actions live in the
  chat header while Plaza is revealed, and the chat toggle sits immediately
  left of the Session-panel toggle.
- [x] The background workspace is interactive only while the chat overlay is
  hidden.
- [x] An added veil plus the existing chat scrim keeps transcript text legible
  over background imagery.
- [x] Embedded Plaza chat content and blank/home Sessions do not render the
  Plaza background.
- [ ] Visual confirmation in the running GUI (browser control is unavailable in
  this environment).

## Status

in-progress (implementation complete; awaiting visual confirmation)
