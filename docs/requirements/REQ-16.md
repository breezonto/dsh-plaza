# REQ-16 — Disable chat-only header controls while Plaza has focus

## Summary

When the chat overlay is closed and Plaza owns the workspace, disable the
chat-only header controls and show them with the standard gray disabled
treatment.

## Motivation

Closing the chat overlay focuses the Plaza canvas, but the Session panel, More
actions, and Open sidebar buttons remained active in the same title row. They
operate on the hidden Conversation, so acting on them while Plaza is focused
produces surprising chat-side changes without visible chat context.

## Behaviour

- With the chat overlay visible, the Session panel, More actions, and Open
  sidebar controls behave normally.
- With the chat overlay hidden, those three controls stay in the header but
  are disabled and gray; they cannot open the Session panel, the session
  actions menu, or the right sidebar.
- The Plaza action buttons and the **Show chat** toggle remain enabled so the
  user can keep working in Plaza and restore the chat at any time.
- Showing the chat restores the three controls to their normal state.
- The disabled state is kept if React re-renders a control while the chat
  stays hidden.

## Design notes / constraints

- `PlazaHeaderUtilities` owns the header effect that already marks the header
  with `data-plaza-chat-hidden`. The same effect disables the controls matched
  by `[data-session-panel-toggle]`, `[data-context-menu-trigger]`, and
  `[data-sidebar-right-expand]` using the native `disabled` property, which
  inherits DSH's shared disabled opacity/gray treatment.
- A `MutationObserver` on the header reapplies the disabled state if a
  control re-renders; cleanup re-enables only the controls that Plaza
  disabled.
- This uses the existing DSH header controls without requiring another DSH
  slot or API change, and the standalone Plaza panel is unaffected.

## Acceptance criteria

- [x] The Session panel, More actions, and Open sidebar header controls are
  disabled while the chat overlay is hidden.
- [x] The three controls use the shared disabled gray treatment.
- [x] They are re-enabled when the chat overlay is shown.
- [x] The Show chat toggle and the four Plaza action buttons stay enabled.

## Status

in-progress (implementation complete; awaiting visual confirmation)
