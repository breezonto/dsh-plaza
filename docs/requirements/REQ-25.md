# REQ-25 — Provider top inset for the right-side editor panel

## Summary

Let a canvas provider report a top inset (in pixels) so the Plaza right-side
editor panel and its collapsed rail start below that inset. KGD reports the
height of its document tab bar, preventing the editor panel from covering the
tab bar and its **+** button.

## Motivation

The editor panel is an overlay anchored to `top: 0` of the Plaza body. KGD's
document tab bar is at the top of the canvas, so the open editor panel covered
its right side (tabs and **+**). Providers need a way to reserve a top strip
for their own navigation.

## Behaviour

- The canvas provider receives an optional `registerPanelInset(px)` callback.
- Plaza stores the reported inset and applies it as the `top` of
  `.dsw-plaza-editor` and `.dsw-plaza-editor-rail`; both keep `bottom: 0`, so
  their height becomes `Plaza body height - inset`.
- Providers that do not call `registerPanelInset` keep the existing
  full-height panel (`top: 0`).
- KGD measures its `.dsw-kgd-nav` element and reports its height on mount and
  via a `ResizeObserver`; it reports 0 when the nav unmounts or the canvas
  unmounts.
- The editor panel's resizer remains inside the panel and therefore also
  starts at the inset.

## Design notes / constraints

- `registerPanelInset` is a setter (`setPanelTopInset`) passed through the
  canvas provider props; do not call it during render.
- The inset is not persisted; it is derived from layout after mount.
- The canvas wrapper's 34px right gutter (REQ-24) is unchanged.

## Acceptance criteria

- [x] Canvas providers receive `registerPanelInset`.
- [x] The panel and rail start at the reported inset and keep bottom anchoring.
- [x] KGD reports its tab-bar height and updates on resize.
- [x] Providers that do not register an inset are unchanged.
- [ ] Visual confirmation in the running GUI.

## Status

in-progress (implementation complete; awaiting visual confirmation)
