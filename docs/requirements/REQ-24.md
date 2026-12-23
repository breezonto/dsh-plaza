# REQ-24 — Keep the Plaza canvas width stable across editor toggles

## Summary

Always reserve the collapsed Editor rail's 34px gutter on the Plaza canvas
wrapper, instead of reserving it only while the editor is folded.

## Motivation

The document-editing provider centers its page inside the Plaza canvas
(`max-width: 820px; margin: 0 auto`). Toggling the Plaza right-side editor
changed the canvas width by 34px because the gutter was added only while the
editor was folded, so the centered document content shifted slightly and the
rest of the editing UI appeared to jitter.

## Behaviour

- The Plaza canvas wrapper keeps `right: var(--dsw-plaza-editor-rail-width)`
  in both the editor-open and editor-folded states.
- Toggling the right-side editor changes only the editor overlay/rail; provider
  canvas content keeps the same layout width, so a centered document editor
  does not shift.
- The rail remains visible when folded and never covers the canvas content.

## Design notes / constraints

- Keep the existing CSS variable `--dsw-plaza-editor-rail-width` (34px).
- The chat layer's width continues to follow the editor state; this fix is
  scoped to the provider canvas wrapper.

## Acceptance criteria

- [x] The canvas wrapper reserves 34px on the right regardless of whether the
  editor is open or folded.
- [x] Toggling the editor does not change provider canvas layout width.
- [x] The centered document-editing page does not shift during the toggle.
- [ ] Visual confirmation in the running GUI.

## Status

in-progress (implementation complete; awaiting visual confirmation)
