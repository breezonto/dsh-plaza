# REQ-11 — Foldable Metadata section in the Workbench details panel

## Summary

Group every node field shown by the Workbench selected-node details panel into
one **Metadata** section that can be collapsed and expanded.

## Motivation

Card details can contain many rows (identity, album, image dimensions, detector
scores, source page, bbox, board position/scale). Showing them all above the
caption makes the editor panel long; a single foldable section keeps the preview
and text reachable while preserving the full record when expanded.

## Behaviour

- Card and image details render their fields inside a **Metadata** section with
  a disclosure button and caret.
- The section is expanded by default; clicking its header collapses/expands it.
- The header uses `aria-expanded`, a visible caret, hover feedback, and a
  focus-visible outline.
- The preview and the card text section remain outside the Metadata section.
- Card rows remain: Type, ID, Page, Classification, Album, Path, Image size,
  Label, Mode, Score, SAM score, Source page, BBox (page px), Position, Scale.
  Image rows remain: Type, Name, Path, Position, Scale.

## Acceptance criteria

- [x] All detail fields are grouped under a **Metadata** heading.
- [x] Clicking the heading folds and unfolds the fields.
- [x] The fold state is visible via the caret and `aria-expanded`.
- [x] Preview and card text stay visible outside the fold.

## Status

done
