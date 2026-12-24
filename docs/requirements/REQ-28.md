# REQ-28 — Plaza-owned shared entity/Card search

## Summary

Move the entity search palette from KGD to Plaza. The palette searches the
shared context and lets each consuming view adapt the selected result.
`Ctrl+Enter` / `Meta+Enter` remains the shortcut.

## Behaviour

- `plaza.search.open({ anchor, onSelect })` opens the Plaza-owned palette;
  the selected result is passed to the view's `onSelect`.
- Results come from `plaza.shared.search` and are filtered by
  **All / Entities / Cards / Classes**.
- The palette UI and CSS live in dsh-plaza.
- KGD inserts `dsh-doc://` for its documents, `dsh-card://` for Workbench
  Cards, `dsh-entity://` for KGV entities, and `dsh-class://` for classes.
- KGV adds/selects an overlay node for a Card; the node details expose Card
  metadata and relationships.
- Workbench selects a matching card on its board (other results are reported
  in a notice until cross-view insertion is designed).
- KGV, KGD, and Workbench all open the palette with `Ctrl+Enter`.

## Acceptance criteria

- [x] KGD no longer renders its own palette.
- [x] One Plaza palette searches entities and Cards from all registered views.
- [x] Each view adapts the result for its own semantics.
- [x] Ctrl+Enter remains in KGD, KGV, and Workbench.
- [ ] Visual confirmation in the running GUI.

## Status

in-progress (implementation complete; awaiting visual confirmation)
