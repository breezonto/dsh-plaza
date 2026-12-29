# REQ-8 — Rename the PureRef tab to Workbench

## Summary

Rename the built-in data view's display label from **PureRef** to **Workbench**
in the tab manager and `+` menu.

## Motivation

Plaza's built-in board is still PureRef-style, but the product name no longer
matches the broader workbench role the view has grown into (images, card-model
albums, overlays, and the selected-node inspector).

## Behaviour

- The built-in `canvas` provider registers with the label **Workbench** on both
  the Host and Client halves, so new tabs and the `+` menu show **Workbench**.
- Existing persisted tabs whose auto-generated label was `PureRef` or
  `PureRef <n>` migrate once to `Workbench` / `Workbench <n>` when the Host
  first sanitizes the tab state; a `state.migrations` marker records that the
  migration ran, so custom user-renamed labels (including a later deliberate
  `PureRef` name) are preserved.
- "PureRef-style" remains in prose that describes the pan/zoom board style.

## Acceptance criteria

- [x] The `canvas` provider label is **Workbench** in both `index.js` and
  `src/client.js`.
- [x] Existing persisted `PureRef` tabs render as **Workbench** without manual
  renaming, including numbered duplicates.
- [x] The migration runs once and does not rewrite a custom tab name after it.
- [x] Documentation and the Host `canvas` transform summary use **Workbench**
  for the built-in view.

## Status

done
