# REQ-29 — Unified editor panel layout

## Summary

Unify the Workbench and Ontology Documents editor panel structure.

## Behaviour

Both panels use collapsible **Metadata** then collapsible **Relationships &
properties** in this top-to-bottom order:

1. **Metadata** — collapsible.
2. **Relationships & properties** — collapsible.

Workbench additionally shows its always-visible **Card data** (picture + caption)
above Metadata. Its metadata contains the Card
ID/album/card id/page/classification/image/position fields, and relationships
& properties contains relationships plus label/mode/score/etc.

KGD no longer renders a read-only Markdown source box in the editor panel; the
Markdown body is edited in the main editor. Its metadata contains the title,
file, Card ID, and entity metadata, and relationships & properties contains
document references/backlinks, Card relationships, workspace/graph stats, and
delete actions.

## Acceptance criteria

- [x] Workbench uses Card data → Metadata → Relationships & properties.
- [x] KGD uses Metadata → Relationships & properties.
- [x] Metadata and Relationships & properties are collapsible.

## Status

done
