# REQ-30 — Future KGV semantic view and external Card reconciliation (design)

## Summary

Design (without implementing) how KGV can act as the semantic view of Cards
and external linked data such as Wikidata.

## Design

- A Card is a knowledge-graph entity with a local `CD...` id. Its metadata,
  relationships, and custom data are exposed to KGV through `plaza.shared`.
- KGV currently adds a lightweight overlay node for a searched Card. Future
  work can make that node first-class in the semantic view: metadata as node
  properties, `relationships` as edges, and grouped external links.
- `metadata.externalIds` and `sameAs` relationships are reserved for external
  reconciliation. A future reconciler plugin would implement search/link/unlink
  and always keep the local Card id authoritative.
- The full design notes are in `docs/CARD_MODEL.md`.

## Acceptance criteria

- [x] Design notes added to `docs/CARD_MODEL.md`.
- [ ] Implementation deferred.

## Status

design-only
