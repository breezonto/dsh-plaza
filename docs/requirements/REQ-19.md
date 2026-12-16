# REQ-19 — Card caption/provenance header and actions menu

## Summary

Move each Workbench card's caption and page provenance to the top-left of its
top margin, format them as `caption [pageN]`, and replace the old top-right
metadata with a `···` actions button that opens a card context menu.

## Motivation

The card id and its page provenance belong together as one citation-like label.
The old top-right page/classification cluster split that information across the
header and left no room for per-card actions. A top-right menu makes card-only
actions available without selecting the toolbar or using the keyboard.

## Behaviour

- A card's top margin shows its caption (the card id) followed by its page
  provenance in square brackets: `p0019-01 [page19]`. When a page is absent only
  the caption is shown.
- The old top-right page and classification badges are no longer on the card
  face. Classification remains in the Workbench details panel.
- A `···` button sits at the top-right of the top margin. Clicking it opens a
  context menu with:
  - **Copy card ID**;
  - **Copy card text** when the card has text;
  - **Delete card**.
- Copy actions show the board's existing notice feedback. Deleting from the menu
  removes that card from the board and clears its selection/focus.
- Opening the menu leaves the current card selection and details focus
  unchanged. The `···` button does not start a card drag or board pan.
- The card footer text toggle, annotation overlays, drag/reorder selection,
  multi-select, and the board toolbar are unchanged.

## Design notes / constraints

- The card header keeps its 28px height and line clipping. The caption takes the
  remaining width with ellipsis; the menu button is fixed at the right.
- The menu is rendered through a `react-dom` portal to `document.body` so the
  card's CSS transform and `overflow: hidden` cannot scale or clip it. It is
  positioned from the button's screen rectangle and returns focus to the button
  on Escape.
- Pointer-down is stopped on the trigger and menu so the board's drag/selection
  handlers do not start. Outside pointer-down is detected in the capture phase
  so opening another card's menu closes the previous one.
- Escape, Tab, ArrowUp/ArrowDown, Home/End, window resize, wheel, and scroll
  dismiss the menu.
- Copy failures and success are reported through the existing board notice.

## Acceptance criteria

- [x] A card top-left shows `<caption> [pageN]`.
- [x] The card top-right renders a `···` actions button.
- [x] Clicking `···` opens a card context menu.
- [x] The menu can copy the card ID, copy available card text, and delete the
  card.
- [x] Opening the menu does not select/focus the card, drag it, or pan the
  board.
- [x] Classification remains available in the details panel.
- [ ] Visual confirmation in the running GUI.

## Status

in-progress (implementation complete; awaiting visual confirmation)
