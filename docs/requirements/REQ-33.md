# REQ-33 — Browser tab title names the active Plaza tab

## Summary

While the Plaza page is open, the browser tab title is
`DSH Plaza | <active tab name>`, where `<active tab name>` is the label of the
currently open Plaza data-view tab.

## Behaviour

- Opening Plaza shows `DSH Plaza | <active tab name>` in the browser tab.
- Switching, closing, adding, or renaming a Plaza tab updates the browser tab
  title to the newly active tab label.
- A custom tab name set with rename is used verbatim.
- With no active tab (for example before the persisted tab list loads or after
  the last tab closes), the title is `DSH Plaza`.
- The settings page keeps the active tab's label in the title.
- Leaving the Plaza page restores the shell-owned title.

## Design notes / constraints

- The DSH shell's `DocumentTitle` sets the build/localized product title while
  any global `main` panel is selected and offers no panel-title slot. Plaza
  therefore sets `document.title` from `PlazaView` while its main panel is
  mounted.
- A `MutationObserver` on `document.head` reasserts Plaza's title if the shell
  writes the product title during a panel transition. The observed shell title
  is remembered and restored when Plaza unmounts unless the shell has already
  replaced the title itself.
- The active label uses `resolveTabLabel`, so an unlabeled tab falls back to
  its provider label just as the visible tab strip does.

## Acceptance criteria

- [x] The browser tab shows `DSH Plaza | <active tab name>` while Plaza is open.
- [x] The title follows tab switches and renames.
- [x] The title falls back to `DSH Plaza` with no active tab.
- [x] Leaving Plaza restores the shell title.
- [ ] Visual confirmation in the running GUI.

## Status

in-progress (implementation complete; awaiting visual confirmation)
