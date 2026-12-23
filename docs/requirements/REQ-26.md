# REQ-26 — Font size setting scales Plaza and dependent plugins

## Summary

Add a **Font size (px)** setting to Plaza's settings page and propagate it to
Plaza and every dependent plugin. The setting is stored with the other Plaza
settings and takes effect immediately.

## Motivation

Plaza hosts multiple plugin views (Workbench, KGD, KGV, Babylon). Their text
sizes were fixed in CSS, so users had no single place to make the whole
workspace easier to read.

## Behaviour

- Settings → **Appearance** contains a **Font size (px)** number field with
  range 10–18 and default 13.
- Changing the value persists `fontSize` alongside `outputPath` under the
  Plaza `settings` state and applies immediately.
- Plaza sets `--dsw-plaza-font-size` (the selected px) and
  `--dsw-plaza-font-scale` (selected px / 13) on the Plaza root and on
  `document.documentElement`, so portals inherit them too.
- Plaza and the dependent plugins (KGD, KGV, Babylon) express UI text sizes as
  `calc(<px> * var(--dsw-plaza-font-scale, 1))` for both `font-size` and
  `line-height`, so all their visible text and line spacing scale together.
- Dependent-plugin UI outside `font-size`/`line-height` declarations is not
  scaled; the fallback `1` preserves the original layout when no Plaza
  variable is present.

## Design notes / constraints

- The Host validates/clamps `fontSize` to 10–18 and defaults to 13; old
  settings without `fontSize` keep working.
- The setting is a Plaza-level scale, not DSH's global conversation font
  setting. It is applied through a CSS variable rather than a stylesheet
  rewrite per plugin.
- New dependent-plugin styles should wrap numeric px font-size/line-height
  declarations in the same `calc(... * var(--dsw-plaza-font-scale, 1))`
  expression.

## Acceptance criteria

- [x] Plaza settings exposes the Font size (px) control.
- [x] The value persists and reloads with Plaza settings.
- [x] Plaza UI text scales with the setting.
- [x] KGD, KGV, and Babylon UI text scales with the setting.
- [x] Default 13 px leaves the current layout unchanged.
- [ ] Visual confirmation in the running GUI.

## Status

in-progress (implementation complete; awaiting visual confirmation)
