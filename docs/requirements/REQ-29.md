# REQ-29 — Unified right-panel layout

## Summary

Unify the Workbench and Ontology Documents right-panel structure.

## Behaviour

Both panels use this top-to-bottom first-level order:

1. **Card data** — custom data, always visible.
2. **Metadata** — collapsible.
3. **Relationships & properties** — collapsible.

For Workbench, Card data is the picture + caption, metadata contains the Card
ID/album/card id/page/classification/image/position fields, and relationships
& properties contains relationships plus label/mode/score/etc.

For KGD, Card data is the Markdown source, metadata contains the title, file,
Card ID, working directory, and entity metadata, and relationships & properties
contains document references/backlinks, Card relationships, workspace/graph
stats, and delete actions.

## Acceptance criteria

- [x] Workbench uses the new order.
- [x] KGD uses the same order.
- [x] Metadata and Relationships & properties are collapsible.
- [ ] Visual confirmation in the running GUI.

## Status

in-progress (implementation complete; awaiting visual confirmation)
