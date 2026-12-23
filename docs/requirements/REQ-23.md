# REQ-23 — Remove the in-panel editor fold button

## Summary

Remove the fold button from the right-side editor head. Keep the Plaza
header's editor toggle and the collapsed right-edge **Editor** rail.

## Motivation

Toggling the right-side editor from the in-panel fold button made almost every
Plaza UI widget jitter during the state change. The same toggle in the Plaza
header did not reproduce the jitter. The in-panel control also drove the
keyboard-focus handoff between the editor head and the rail, which is no
longer needed.

## Behaviour

- The right-side editor head no longer renders a fold button.
- The Plaza header's editor icon is the fold/unfold control.
- When the editor is folded, the collapsed right-edge **Editor** rail remains
  and reopens it.
- Toggling from the Plaza header does not trigger a focus handoff into the
  editor or rail.
- The editor head still renders its provider/Save configuration content (or
  the compact provider title for `hideConfigSave` providers).

## Design notes / constraints

- Remove the editor-head fold button, its ref, and the focus-transfer effect
  from `PlazaView`.
- Remove the rail's focus-transfer flag; the rail only sets `editorOpen` true.
- Keep the existing `dsw-plaza-editor-rail` styling and 34px canvas gutter
  (made invariant across editor states by [REQ-24](REQ-24.md)).

## Acceptance criteria

- [x] No fold button appears in the right-side editor head.
- [x] The Plaza header editor toggle still folds/unfolds the editor.
- [x] The collapsed Editor rail still reopens the editor.
- [x] The editor head still renders Save configuration / provider title.
- [ ] Visual confirmation in the running GUI.

## Status

in-progress (implementation complete; awaiting visual confirmation)
