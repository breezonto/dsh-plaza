# REQ-1 — Resizable right-side editor

## Summary

Make the Plaza right-side editor width adjustable: it must fit its widgets
without horizontal overflow, and the user can drag its left edge to resize it.

## Motivation

The editor was a fixed `320px` overlay. The position/rotation/scale vector
inputs (three number fields side by side) overflowed that fixed width, forcing a
horizontal scroll. A fixed width also did not adapt to wider panels or narrower
windows.

## Acceptance criteria

- The editor's controls never overflow horizontally: the three-across vector
  grids shrink to fit the sidebar.
- Dragging the editor's left edge resizes it (clamped between 240 px and
  720 px, capped at 92% of the panel width).
- The drag handle shows a hover accent and uses `col-resize`/`touch-action: none`.
- The fold (toggle) behavior is unchanged.

## Design notes / constraints

- **Grid overflow fix:** the vector grids use
  `grid-template-columns: repeat(3, minmax(0, 1fr))` and the inputs use
  `width: 100%; min-width: 0`, so `1fr` columns can shrink below their
  min-content (the `auto` minimum of a plain `1fr` was the overflow cause).
- **Width is React state** (`editorWidth`), defaulting to 340 px; the editor div
  uses `style={{ width }}` and CSS `max-width: 92%` as a guard.
- **Drag is pointer-based:** `pointerdown` on a `.dsw-plaza-resizer` handle
  records the start X/width, `pointermove` updates `editorWidth` by `startWidth - dx`,
  and `pointerup` removes the listeners.
- **Not persisted:** the width resets on view re-entry (component state only).

## Status

done
