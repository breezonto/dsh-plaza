# REQ-17 — Provider Save-row opt-out and safe file-explorer listings

## Summary

Let a provider hide Plaza's editor-head Save configuration row, and keep
filesystem listings safe under shell aliases and terminal color output.

## Behaviour

- `plazaClient.register()` accepts `hideConfigSave: true`; when the active
  provider sets it, the editor head omits the Save configuration row. Providers
  that do not set it keep the row.
- KGV registers with `hideConfigSave: true`.
- Directory listings run `command ls -1p --color=never -- <dir>` so shell
  aliases and functions cannot intercept `ls`.
- Shell output is stripped of ANSI/terminal control sequences before the
  explorer parses or displays it, covering the home directory, listings, and
  search results.

## Acceptance criteria

- [x] A provider can hide the Save configuration row via `hideConfigSave: true`.
- [x] KGV opts out, so its editor has no Save configuration row.
- [x] The file explorer lists real directories even with a custom `ls` alias.
- [x] Path names shown in the explorer contain no ANSI escape sequences.
- [x] Directory picker listings use the same safe command.

## Status

done
