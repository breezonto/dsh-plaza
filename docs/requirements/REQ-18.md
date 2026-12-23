# REQ-18 — Remove the standalone Plaza sidebar entry

> Superseded by [REQ-22](REQ-22.md): Plaza is again a standalone main panel,
> now opened in its own browser tab, and it is no longer the chat-session
> background.

## Summary

Remove Plaza's left-sidebar **Plaza** button and its standalone main panel.
Plaza remains available as the workspace behind an active Conversation.

## Motivation

The chat-session background now hosts the Plaza tab strip, canvas, editor, and
action buttons. Keeping a second standalone workspace behind a left-sidebar
entry duplicates navigation and leaves an alternate, partially overlapping UI.

## Behaviour

- The left sidebar no longer renders a **Plaza** item between **Library** and
  **Automation tasks**.
- Plaza no longer registers a standalone `main` panel. A previously selected
  Plaza main panel is cleared, and the app falls back to the Conversation.
- The chat-session background remains: the right-aligned Plaza tab strip, the
  chat header actions and show/hide toggle, the canvas, the editor, the
  snapshot/settings dialogs, and provider persistence are unchanged.
- The standalone page's embedded Conversation overlay is no longer exposed.
  Plaza's shared view and tab store are still used by the chat background.
- Provider registration through `plazaClient`, Host storage, and the
  `/api/plaza` HTTP API are unchanged.

## Design notes / constraints

- Remove the `sidebar.panellist` entry, the `main` entry keyed `plaza`, and the
  session-scoped `plaza.chat.conversation` child slot.
- Remove the standalone page wrapper and its session-retention injection; the
  background frame keeps mounting the shared `PlazaView`.
- The standalone sidebar glyph and `en.panel` label are no longer registered.
- No DSH change is required for this removal.

## Acceptance criteria

- [x] The left sidebar has no **Plaza** item.
- [x] No standalone `main` panel is registered for Plaza.
- [x] The chat-session background and its tab/strip/header controls still
  register and remain functional.
- [x] Requiring no standalone page does not affect provider registration or
  persisted tab/record data.
- [ ] Visual confirmation in the running GUI.

## Status

in-progress (implementation complete; awaiting visual confirmation)
