# REQ-9 — Reorder Plaza tabs by dragging

## Summary

Let the user drag a tab label left or right in the Plaza header to change the
tab order, like a browser tab bar, and persist the new order.

## Motivation

Plaza already persisted tab order and its README described tabs as reorderable,
but the Plaza header offered no way to move a tab. Users reviewing several data views
need to arrange related tabs next to each other.

## Behaviour

- Dragging a tab label over another tab shows a vertical insertion line at the
  target tab's left or right edge, depending on which half of the target the
  pointer is over.
- The dragged tab is dimmed while the drag is in progress; the insertion line
  disappears when the pointer leaves a valid target or the drag ends/is
  cancelled.
- Dropping before/after the target moves the dragged tab to that position. The
  active tab, its record, and its canvas state are unchanged.
- With a tab label focused, `Shift+←` / `Shift+→` moves it one position left or
  right; the new position is announced through a polite live region.
- Dropping a tab on itself is a no-op. The close button and in-place rename
  input are not drag sources.
- The new order is saved with the rest of the Tab Manager state (`putState`) and
  restored on reload/re-entry.

## Acceptance criteria

- [x] Dragging a tab label and dropping it on another tab reorders the tabs.
- [x] A before/after insertion indicator shows where the tab will land.
- [x] A focused tab can also be reordered with `Shift+←` / `Shift+→`, with an
  accessible status announcement.
- [x] The active tab remains selected after a reorder.
- [x] The persisted `state.tabs` order matches the visible order and survives a
  page reload / re-entry.
- [x] Closing, renaming, and adding tabs continue to work.

## Status

done
