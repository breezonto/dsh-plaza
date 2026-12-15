# REQ-6 — Picture-card nodes and collapsible text footers

## Summary

Render `pocr album --cards picture` albums as one Workbench node per cropped
illustration, and make each card's caption footer a disclosure that expands or
collapses its text.

## Motivation

`pocr` page cards are right for reviewing a scan in context, but a Workbench board
of artbook illustrations wants one node per illustration. The card model now
emits picture cards (`classification: "picture"`) whose `image` is the crop and
whose `text` is the associated caption. Page-mode annotation overlays do not
apply to those cards, and the fixed one-line caption clipped longer captions.

## Acceptance criteria

- A card with `classification: "picture"` renders its own image as the box
  image (crop or full-page fallback); `text_blocks`/`pictures` overlays remain
  driven by the model and are empty for picture cards.
- Every card footer with text is a button with `aria-expanded`; clicking it
  expands the full text and clicking it again collapses back to two lines.
- Expanding a card does not alter its stored board position; it raises the
  card's stacking order so the text is readable over neighbours.
- The footer toggle does not begin a card drag (pointer events are contained
  by the button) and selects the card for deletion feedback; dragging the
  header/image and deletion are otherwise unchanged.
- An expanded footer scrolls with the wheel and its scrollbar without zooming
  or dragging the board; the caption cannot be dragged through the card.
- Page-mode cards keep the existing overlay/`T` behavior.
- Re-importing an album whose card ids changed (for example page cards
  regenerated as picture cards) replaces the old boxes for that album instead
  of leaving stale ids on the board. The replacement grid reuses the album's
  previous origin, and an explicit import bypasses the module album cache so a
  freshly regenerated `cards.json` is read. Re-importing also reloads when a
  card's image path/size or classification changed, so a revised crop format
  (for example PNG alpha cutouts replaced by JPEG mask-bbox crops) is picked up.

## Design notes / constraints

- The toggle keeps its state in `CardBox`; the tab record still stores only
  layout plus album metadata, so persistence stays minimal.
- Collapsed footers are 38 px (two lines); expanded footers cap at 240 px and
  scroll. The card grows downward, so expansion is a review action rather than
  a re-layout.
- No new dependencies; all styling uses existing theme tokens and plain CSS.

## Status

done
