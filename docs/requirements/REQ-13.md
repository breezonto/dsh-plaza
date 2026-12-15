# REQ-13 — Move tab renaming to the top-bar tab; default tab numbering from 0

## Summary

Remove the tab-name input from the right-side editor head and rely on
double-clicking a top-bar tab for renaming. New tabs are named
`<provider> 0`, `<provider> 1`, … per provider type.

## Motivation

The right-panel tab-name field duplicated the inline tab rename and occupied
the top of the editor, while the top-bar tab can expose the name in place.
Default names now carry a stable per-type index starting at 0, matching the
`Workbench 0`, `Knowledge Graph 1` naming convention.

## Behaviour

- The right-side editor head contains only the **Save configuration** row; the
  **Tab Name** label and input are gone.
- Double-clicking a top-bar tab label opens an inline input (Enter commits,
  Escape cancels, empty names are ignored); a focused tab label also opens it
  with `F2`.
- Creating a tab of a provider type chooses the next index based on the
  currently open tabs of that type, starting at 0; an already-used default label
  within that type is skipped so names do not collide.
- Existing tab names are left untouched.

## Acceptance criteria

- [x] No tab-name input is rendered in the right panel.
- [x] The top-bar tab remains renameable by double-click and by `F2`.
- [x] New tabs start at `<provider> 0` and increment per type.
- [x] The default-name generator avoids collisions with existing labels of the
  same type.

## Status

done
