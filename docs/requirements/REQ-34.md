# REQ-34 — Expose the open editor panel's overlap to canvas providers

## Summary

The Plaza canvas wrapper exposes `--dsw-plaza-editor-overlap`, the pixel width
by which an open right-side editor panel covers the provider canvas beyond the
permanent editor rail gutter.

## Motivation

Plaza's right-side editor is an overlay: opening it slides over the provider
canvas rather than resizing that canvas. Providers whose content should stay
centered in the remaining visible space need the panel's effective overlap.
KGD uses this value so its centered document editor moves with the panel's
open/hide transition.

## Behaviour

- While a provider canvas is mounted, its wrapper sets
  `--dsw-plaza-editor-overlap` to:
  - `0px` when the editor panel is folded;
  - `max(0px, editorWidth - 34px)` while the panel is open, where 34px is the
    always-reserved editor rail gutter.
- The value follows editor width changes while the panel is resized.
- The variable is inherited by the active provider's DOM; providers that do
  not use it are unaffected.

## Design notes / constraints

- The rail width is the shared `PLAZA_EDITOR_RAIL_WIDTH` constant, also used
  by the stylesheet's `--dsw-plaza-editor-rail-width`.
- The variable is set on the `.dsw-plaza-canvas` wrapper, not on the whole
  document, so it is scoped to the provider surface.
- This is a CSS-only contract; no new provider props are required.

## Acceptance criteria

- [x] A canvas provider can read `--dsw-plaza-editor-overlap`.
- [x] The value is zero while the editor is folded.
- [x] The value reflects the panel's overlap while it is open or resized.
- [x] Existing providers are unaffected if they ignore the variable.
- [ ] Visual confirmation in the running GUI.

## Status

in-progress (implementation complete; awaiting visual confirmation)
