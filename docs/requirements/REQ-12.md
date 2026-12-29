# REQ-12 — Multilingual text in the Workbench detail panel

## Summary

Add a globally applied language selector to the Workbench detail panel's text
area so card translations from the card model can be viewed per selected node.

## Motivation

Card `text` is the original OCR-language content; translations live under an
optional `translations` map keyed by the four supported locales only. Users
need to switch the detail view between the supported languages without changing
the card footer, which should remain in the original language.

## Behaviour

- The detail panel's **Text** section gets a `<select>` with exactly four
  options: English (US), Simplified Chinese, Japanese, and Spanish (Spain),
  matching the card-model locale keys `en-US`, `zh-Hans`, `ja-JP`, and
  `es-ES`. There is no **Original** option.
- Selecting a language updates a Plaza-level setting shared by every focused
  card (and every Workbench tab); the value persists in browser
  `localStorage` under `dsh-plaza.detailLanguage`.
- For the selected locale, the panel shows `card.translations[locale]`; if that
  key is absent or blank it displays exactly
  `The language selected not available now`. The original OCR text remains in
  `card.text` and the card footer, not in a dropdown option. The default
  selection is `en-US`; a legacy persisted `original` value migrates to that
  default.
- Card footers keep showing the original `card.text`; the selector affects
  only the editor panel text area.
- Existing node selection, card preview, metadata display, and the global
  language state survive switching between cards/tabs.

## Provider API

Editor components receive two additional props:
`detailLanguage` (current value, one of the four locale keys) and
`onDetailLanguageChange(nextValue)`. The built-in Workbench editor wires these
to its text-area selector.

## Acceptance criteria

- [x] A language dropdown appears in the Workbench detail panel's text area.
- [x] The selection is global across cards and tabs and persists in
  localStorage.
- [x] Only the four supported locales are offered; the default is `en-US` and
  there is no Original option. Translations are read from
  `card.translations`.
- [x] Missing translations show "The language selected not available now".
- [x] Card footers remain in the original OCR language.
- [x] No card record/storage schema change is required for the UI state.

## Status

done
