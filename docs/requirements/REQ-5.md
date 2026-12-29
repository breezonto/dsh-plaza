# REQ-5 — Render OCR card-model albums on the Workbench board

> **UI note:** the file explorer referenced below was moved out of the
> editor panel into the Plaza header **Open** dialog by [REQ-7](REQ-7.md). The
> card import/reload rules are unchanged.
>
> **UI note (REQ-19):** the card header now shows the caption and page
> provenance as `caption [pageN]` at the top-left, with a `···` actions menu at
> the top-right. Classification remains in the details panel.

## Summary

Load a `cards.json` album produced by `pocr album` (the **card model**,
schema v1, documented in `/home/breezonto/workspace/ocr/docs/CARD_MODEL.md`)
into Plaza's built-in Workbench board and render each card as an isolated box
containing its page image, OCR text-block boxes, sub-picture boxes, and caption.

## Motivation

The card model is shaped for a canvas: each card has an image, normalised
`anchor`/`bbox_px` text geometry, optional `pictures[]`, and classification
metadata. Workbench is Plaza's pan/zoom board, so visualizing an album there turns
`cards.json` into a browsable contact sheet instead of raw JSON. The previous
board could only place individual raster images, and clicking a JSON file in
the file explorer tried to display it as an image.

## Acceptance criteria

- Clicking a card-model JSON file (for example `cards.json`) in the Workbench
  file explorer loads the album and places **one isolated box per card** on the
  board. Dragging a card-model JSON file onto the board does the same at the
  drop position.
- A card box shows its page image; the card id, page, and classification
  (`artwork` / `captioned` / `text`) in the header; and the joined card text in
  the footer.
- Each `text_blocks[]` entry is drawn as an overlay rectangle positioned from
  its `bbox_px` relative to the card image, styled by `zone`, with the block
  text as content/tooltip. Each `pictures[]` entry is drawn as a dashed overlay
  labelled by its detector `label` (`sam2` crops get a distinct style).
- The board toolbar gains a `T` toggle that shows/hides the OCR and
  sub-picture overlays for all card boxes.
- Card boxes can be selected, dragged, and deleted like board images (toolbar
  delete or Delete/Backspace).
- Card boxes persist in the tab record under `cards`, alongside existing
  `images` and `view`. Only the album path, card id, display metadata, and
  layout (`x`, `y`, `scale`) are stored — `cards.json` remains the source of
  truth for image paths and OCR geometry.
- Re-importing an unchanged album skips cards already on the board
  (deduplicated by album path + card id). Re-importing an album whose card ids
  changed replaces that album's old boxes (a reload), so stale ids do not
  linger with "card not found"; importing another album starts a new grid to
  the right of the existing card boxes.
- The Workbench `registerSerialize` output and the Host `canvas` transform
  include card boxes, so Save configuration and corpora exposure cover them.
- A non-card JSON file produces a clear notice instead of being added as a
  broken image.

## Design notes / constraints

- **Card model contract:** read `kind === "artbook-cards"` and `cards[].id`,
  `image.path/width/height`, `text_blocks[].bbox_px/zone/text`, `pictures[]`,
  `page`, `classification`, and `text`. Image paths are resolved relative to
  the directory containing `cards.json` (per §4.2 of the card model).
- **No card data duplication:** `record.cards[]` holds
  `{ id, albumPath, cardId, page, classification, imagePath, imageWidth,
  imageHeight, x, y, scale }`. The image bytes and album JSON are read on demand through the
  existing `workspaceFiles.readBytes` Remote, with a module-level album cache.
- **Rendering:** `CardBox` uses CSS aspect ratio derived from
  `image.width/height`, so overlay percentages from `bbox_px` stay aligned
  without measuring the loaded image. Overlays are pointer-events-light and the
  whole box is the drag target.
- **Layout:** imports are packed into a six-column grid using each card's
  image aspect ratio; after adding a card the board keyed render and persisted
  record stay in sync through the existing `onChange` auto-save path.
- **Compatibility:** existing `record.images` remain unchanged; a record
  without `cards` renders no card boxes. Legacy `selectedPath` hydration is
  preserved.

## Status

done

## Extension

Picture-card albums and collapsible caption footers are covered by
[REQ-6](REQ-6.md).
