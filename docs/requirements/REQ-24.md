# REQ-24 — Keep the Plaza canvas width stable across editor toggles

## Summary

Always reserve the collapsed Editor rail's 34px gutter on the Plaza canvas
wrapper, instead of reserving it only while the editor is folded.

## Motivation

The provider canvas needs a stable layout width while the editor toggles, so
providers that do not opt into panel-aware layout are not reflowed by the
editor overlay. Providers that need to follow the open panel ask for it
through the editor overlap variable instead (REQ-34).

## Behaviour

- The Plaza canvas wrapper keeps `right: var(--dsw-plaza-editor-rail-width)`
  in both the editor-open and editor-folded states.
- Toggling the right-side editor changes only the editor overlay/rail; provider
  canvas content keeps the same layout width.
- Providers that want their content to adapt to the visible space use
  `--dsw-plaza-editor-overlap` (KGD uses it for its centered document editor,
  see dsh-kgd REQ-26).
- The rail remains visible when folded and never covers the canvas content.

## Design notes / constraints

- Keep the existing CSS variable `--dsw-plaza-editor-rail-width` (34px).
- The chat layer's width continues to follow the editor state; this fix is
  scoped to the provider canvas wrapper.

## Acceptance criteria

- [x] The canvas wrapper reserves 34px on the right regardless of whether the
  editor is open or folded.
- [x] Toggling the editor does not change provider canvas layout width.
- [x] Panel-aware providers can adapt through the overlap variable.

## Status

done
