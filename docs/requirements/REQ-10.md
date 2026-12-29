# REQ-10 — Workbench multi-select, marquee, selection-preserving pan, icon-only Open

## Summary

Extend Workbench board interaction so nodes can be selected in groups, moved
and deleted together, selected with a right-drag marquee, kept selected while
panning the canvas, and opened from an icon-only Plaza header control.

## Behaviour

### Multi-select and group move/delete

- Shift/Ctrl/Cmd-click toggles a node (image or card box) in the selection;
  pressing on a node without a modifier selects it alone, or keeps the current
  group when the node is already selected.
- Dragging any selected node moves every selected image and card box together;
  the move is persisted as one record update.
- Delete/Backspace and the board trash button remove every selected node.
- The details panel follows the most recently focused node. Clicking a card's
  caption toggle with a modifier toggles selection without toggling its text.

### Right-drag marquee

- Holding the right mouse button and dragging on the board draws a selection
  rectangle and selects every node whose screen box intersects it, updating
  live as the rectangle changes.
- Shift/Ctrl/Cmd at marquee start adds hits to the existing selection; otherwise
  the marquee replaces it.
- The board suppresses the browser context menu so a right-drag is not
  interrupted.

### Selection-preserving pan

- Left-pressing on empty canvas starts a pan; moving the pointer pans without
  clearing the current selection or details panel.
- Only releasing on empty canvas without dragging clears the selection (and
  therefore the details panel).

### Open button

- The Plaza header **Open** control shows only its folder icon; its tooltip and
  accessible label remain **Open file**.

## Acceptance criteria

- [x] Shift/Ctrl-click multi-selects images and card boxes.
- [x] Dragging one selected node moves all selected nodes.
- [x] Delete/Backspace and the trash button delete all selected nodes.
- [x] Right-dragging draws a marquee that selects intersecting nodes live.
- [x] Panning empty canvas leaves the details panel populated; an empty-space
  click clears it.
- [x] The Open button renders only the icon and has the `Open file` tooltip.

## Status

done
