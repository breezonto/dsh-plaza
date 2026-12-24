# REQ-17 — Hide provider Save-configuration input; fix file explorer ANSI/alias output

> Since [REQ-31](REQ-31.md), the editor-head save-path input and Browse control
> are gone for every provider; `hideConfigSave` now suppresses the whole Save
> configuration row. The opt-out mechanism remains.

## Summary

Let a provider opt out of Plaza's editor-head Save configuration path row, and
fix the file explorer's directory listing under shells that alias `ls` to a
colorized replacement such as eza.

## Motivation

KGV now imports its configuration through Plaza's top-bar **Open** button, so
the Save configuration path input at the top of the editor is redundant in the
Knowledge Graph view. Separately, the file explorer and directory picker ran
`ls -1p --color=never --` through the interactive shell. A user alias such as
`alias ls='eza --icons --color=always'` intercepted that call, and eza rejected
`-p` with a colorized error. The error text contained ANSI escapes and was
treated as a directory/file name, producing paths like
`/Users/breeze/ [1m[31merror:[0m unexpected argument '[33m-p[0m`.

## Behaviour

- `plazaClient.register()` accepts `hideConfigSave: true`; when the active
  provider sets it, the editor head renders no Save configuration row
  (path input, Browse, or Save) and closes any open path browser. Providers that
  do not set it keep the existing row.
- KGV registers with `hideConfigSave: true`.
- File listing runs `command ls -1p --color=never -- <dir>` so shell aliases and
  functions cannot intercept `ls`.
- Shell output is stripped of ANSI/terminal control sequences before the explorer
  parses or displays it, covering the home directory, directory listings, and
  search results.

## Acceptance criteria

- [x] A provider can hide the Save configuration row via `hideConfigSave: true`.
- [x] KGV opts out, so its editor has no Save configuration path input.
- [x] The file explorer lists real directories even with the user's `ls` alias.
- [x] Path names shown in the explorer contain no ANSI escape sequences.
- [x] Directory picker listings use the same safe command.

## Status

in-progress (implementation complete; awaiting visual confirmation)
