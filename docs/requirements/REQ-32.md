# REQ-32 — Workspace explorer matches the chat-session workspace browser

## Summary

The Plaza settings workspace explorer now uses the same directory-browser
modal as the chat-session workspace pane's **Add workspace** flow instead of
the plain inline folder list.

## Behaviour

- The **Workspace path** field keeps its text input and **Browse** button.
- **Browse** opens the shared `directory.browser.dialog` Component Factory from
  the DSH Web client, which renders the same directory browser as the
  chat-session workspace picker. When the field already contains a workspace
  path, the browser starts there; an empty field starts at the Host home.
- Plaza supplies the directory source through the client `uiWorkspace`
  service: the browser inherits the same listing, breadcrumbs, path editing,
  two-pane Miller navigation, show-hidden toggle, and New folder dialog as the
  chat workspace pane.
- Confirming a folder writes its path into the Plaza workspace setting and
  persists it; cancelling leaves the current value unchanged.
- The previous `PathBrowser` remains only as a fallback when the shared
  Factory is unavailable.

## Design notes / constraints

- The shared browser is reached through `renderFactorySlot`, not by importing
  Harness Client packages. Plaza injects `uiWorkspace` and
  `@deepseek-ai/dsh-client-ui-workspace` is part of the client dependency
  list.
- `listDirectory` and `createDirectory` are passed from `ctx.uiWorkspace`
  through the main-slot inject face to the settings field.

## Acceptance criteria

- [x] Plaza settings workspace explorer uses the chat-session directory
  browser Factory.
- [x] Listing, path editing, breadcrumbs, two-pane navigation, hidden toggle,
  and New folder come from the shared browser.
- [x] Confirming a folder persists it as the Plaza workspace.
- [x] The old inline browser remains as a fallback.
- [ ] Visual confirmation in the running GUI.

## Status

in-progress (implementation complete; awaiting visual confirmation)
