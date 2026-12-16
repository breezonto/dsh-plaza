# REQ-20 — Ctrl+Enter toggles Plaza and the chat overlay

## Summary

Add **Ctrl+Enter** as a keyboard shortcut for the existing chat-overlay
show/hide toggle while Plaza is the active Conversation background.

## Motivation

Switching between the chat transcript and the interactive Plaza workspace
currently requires reaching for the header toggle. A keyboard shortcut makes the
mode switch faster while working on the canvas.

## Behaviour

- When the current Session has a valid Plaza background, **Ctrl+Enter** toggles
  between showing the chat overlay and showing the Plaza workspace.
- The shortcut controls the same per-Session hidden state as the header toggle.
- Exact Ctrl+Enter only: Alt, Shift, Meta, key repeat, and IME composition do not
  toggle.
- Editable controls and open menus/dialogs keep their keyboard handling. In
  particular, the chat composer's existing Ctrl+Enter send/steer binding takes
  precedence while the composer has focus.
- The toggle button exposes `Control+Enter` through `aria-keyshortcuts`.
- The shortcut is inert when Plaza has no valid tab or background for the
  current Session.

## Design notes / constraints

- `PlazaBackdrop` registers a window keydown listener only while the background
  is active for the current Session.
- The handler reads the live tab store snapshot and only calls the toggle when
  the Session's overlay is available.
- It ignores events whose target is in an input, textarea, select,
  contenteditable/role-textbox, menu, or dialog, and ignores already-prevented
  events. This protects DSH's composer Ctrl+Enter binding.
- No DSH API change is needed.

## Acceptance criteria

- [x] Ctrl+Enter toggles the chat overlay for the current Session when Plaza is
  active.
- [x] The header toggle reflects the same state.
- [x] Ctrl+Enter inside editable controls or open menus/dialogs does not toggle.
- [x] Non-Plaza Sessions and Sessions without a valid Plaza tab do nothing.
- [ ] Visual confirmation in the running GUI.

## Status

in-progress (implementation complete; awaiting visual confirmation)
