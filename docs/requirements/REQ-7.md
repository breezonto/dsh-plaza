# REQ-7 — Plaza header Open dialog and selected-node detail panel

> Since [REQ-31](REQ-31.md), the Open dialog starts in the current Plaza
> workspace and has a **Workspace** button beside Home/Up. The open/import
> behavior and detail panel below remain current.

## Summary

Move file opening out of the editor panel into a Plaza header **Open** button
with a searchable file dialog, and turn the Workbench editor panel into a
detail view for the selected node.

## Motivation

The editor panel was serving two unrelated jobs: browsing/opening files
and being the provider's editor surface. A file explorer there competes with
the canvas and leaves no place to inspect a selected node. A Plaza header action is
the natural entry point for opening data, and the editor panel is more useful
as a focused detail inspector.

## Behaviour

### Open button and searchable file dialog

- A Plaza header **Open** icon button (folder glyph, tooltip "Open file") sits
  immediately left of the snapshot button. It is enabled for providers that expose an opener
  (`openable: true`); the built-in Workbench view does.
- Clicking it opens a modal file explorer with:
  - a search field for recursive **filename** matching under the current
    folder (files only, case-insensitive, pruned heavy directories, sorted,
    capped at 200 results, and bounded by a 12 s find timeout),
  - Up/Home folder navigation and an `ls`-based directory listing,
  - click-to-open file rows and `Escape`/backdrop/close dismissal.
- Selecting a file calls the active canvas's registered `openFile(path)`
  handler. In Workbench:
  - `*.json` is read as a card-model album and imported/reloaded on the board
    using the existing dedupe/reload rules;
  - supported image extensions are added to the board at the current view
    centre;
  - other extensions produce an inline error and leave the dialog open.

### Editor panel detail view

- The Workbench file tree is removed from the editor panel. The panel
  (fold, resize, header, Save configuration) remains.
- Selecting a board image or card calls `onFocus(id)` from the canvas; the
  `PureRefDetails` editor shows that node's preview, type, id/path, position,
  scale, and (for cards) page, classification, album, image dimensions,
  detector label/mode/scores, source page, bbox, and full text.
- With no selection the panel shows a short hint; a missing id shows a
  not-found note. Selecting a file to open clears the current selection.

## API additions

- Provider registration: optional `openable: true`.
- Canvas props: `registerOpenFile(fn)` (register/unregister an async
  `openFile(path)`), and `onFocus(id | null)` for the selected node.
- Editor props: `focusedId` (the canvas's current selection id).
- No Host/storage schema changes; file discovery still uses the terminal
  Remote's `ls`/`find` and file bytes still use `workspaceFiles.readBytes`.

## Acceptance criteria

- [x] Plaza header Open button exists next to the snapshot button and opens the
  dialog for Workbench.
- [x] The dialog lists directories, supports Up/Home, and searches recursively
  for files by name.
- [x] Opening `cards.json` imports/reloads the album; opening an image adds it.
- [x] The editor panel no longer renders a file tree.
- [x] Selecting an image/card updates the editor panel.
- [x] Existing drag/drop image/card import and Save configuration continue to
  work.

## Status

done
