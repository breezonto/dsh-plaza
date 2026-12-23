# REQ-21 — In-panel editor fold button and collapsed rail

> The in-panel editor fold button was removed by [REQ-23](REQ-23.md) because
> toggling from that button made the Plaza UI jitter. The header toggle and
> collapsed rail remain.

## Summary

Make the right-side editor easy to hide and reopen from the Plaza workspace
itself: a fold button in the editor head and a collapsed right-edge rail.

## Motivation

The right-side editor overlays the right edge of the active canvas. For
providers such as ontology documents, the editor holds the metadata panel, and
an open panel reduces the visible document editing region. The existing header
action toggle is available, but the panel itself had no fold affordance, and
providers using `hideConfigSave` had no editor head at all. When collapsed,
there was also no in-workspace way to reopen the panel without reaching for the
header.

## Behaviour

- The right-side editor head is always rendered:
  - with no active tab it shows the generic **Editor** title;
  - with a provider that sets `hideConfigSave: true` it shows the provider
    label as the title instead of the Save configuration row;
  - other providers keep the Save configuration row.
- The head contains a fold button. Clicking it collapses the editor.
- When the editor is collapsed, a narrow full-height **Editor** rail remains
  on the right edge. Clicking anywhere on the rail reopens the editor.
- The canvas wrapper reserves a 34px right gutter in both editor states, so
  the rail does not cover provider canvas content and toggling the editor never
  resizes the canvas (REQ-24).
- The existing header action toggle continues to work and mirrors the same
  `editorOpen` state.
- Folding through the new in-panel button moves keyboard focus to the rail;
  reopening through the rail moves focus back to the in-panel fold button.
  Toggling through the header action leaves focus on the header control.
- The rail's accessible name includes its visible **Editor** label.
- The header action, editor-head fold button, and rail expose
  `aria-controls="dsw-plaza-editor-panel"`; the open/closed state is exposed
  with `aria-expanded`.
- Resizing the open editor remains unchanged.

## Design notes / constraints

- The editor remains a Plaza overlay; the canvas wrapper always reserves the
  rail width. No provider API or register contract changes.
- The rail is rendered in `PlazaView`'s body only when the view is in Plaza
  mode, chrome is visible, and the editor is folded.
- `hideConfigSave` still suppresses only the Save configuration row; it no
  longer suppresses the entire editor head.
- The additional head row reduces the provider editor body height slightly;
  providers should keep their own title/headers inside the body.

## Acceptance criteria

- [x] The editor head renders a fold button for every provider state.
- [x] `hideConfigSave` providers get a compact titled head.
- [x] A collapsed rail is visible and reopens the editor.
- [x] The existing header toggle still folds/unfolds and reflects state.
- [x] The new in-panel controls preserve keyboard focus.
- [x] The collapsed rail's accessible name includes its visible label.
- [x] Resizing still works.
- [ ] Visual confirmation in the running GUI.

## Status

in-progress (implementation complete; awaiting visual confirmation)
