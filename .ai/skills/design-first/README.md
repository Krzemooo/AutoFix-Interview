---
name: design-first
description: Use before coding any new screen, modal, drawer or visual state, to brainstorm an HTML mockup with the user, get acceptance, then export PNGs and a SPEC.md into design/.
---

# design-first

Every view starts as a plain HTML mockup built together with the user, shown inline in the session.
React code starts only after the user accepts it. Output lives in [design/](../../../design/README.md)
and is the source of truth for `ui-builder` and `drawer-motion-specialist`.

## When
- New screen, modal, drawer, bottom sheet, or a new state (empty, overdue, error, loading).
- A layout or hierarchy change. Skip for logic-only work, bug fixes, token value tweaks.

## Phases
1. **Intake.** Collect data, inspirations, brand, components → [brainstorm.md](brainstorm.md).
2. **Draft.** Copy `design/_template/` to `design/<screen>/`, build `mockup.html` → [mockup-rules.md](mockup-rules.md).
3. **Preview inline.** Show the render in the session after every change → [inline-preview.md](inline-preview.md).
4. **Iterate.** One change per round, one closed question per round, log each decision in `SPEC.md`.
5. **Accept.** User explicitly accepts → set `status: accepted` + date in `SPEC.md` frontmatter.
6. **Export.** One PNG per screen and per extra state → [export.md](export.md).
7. **Spec.** Fill `SPEC.md`, incl. testable acceptance criteria → [spec-template.md](spec-template.md).
8. **Hand off.** Implementers follow [handoff.md](handoff.md).

## Hard rules
- No React / RN code for a view until its `SPEC.md` says `status: accepted`.
- Mockup = one self-contained HTML + CSS file. No JS frameworks, no build step, no CDN.
- Default viewport 390x844 (CSS px = pt), safe areas 47 px top, 34 px bottom.
- Colors, spacing, radii, type only via CSS variables named after `src/theme/` tokens
  ([rules/theme-and-ui.md](../../rules/theme-and-ui.md)). A raw value outside `:root` is a bug.
- Data comes from the user or `docs/product-brief.md`. Invented values are marked
  `data-placeholder` and listed in `SPEC.md` "Data used".
- Extra states (drawer, modal, sheet, empty, overdue) = extra `mockup-<state>.html` files and PNGs.
- Show, do not describe: every iteration ends with an inline image, a one-line change note, one question.
- Everything goes to `design/<screen>/`. Nothing in `src/` during this skill.

## Output
```
design/<screen>/
  mockup.html            # default state
  mockup-<state>.html    # drawer, modal-<name>, empty, overdue, ...
  01-default.png         # after acceptance, 780x1688 (390x844 @2x)
  02-<state>.png
  SPEC.md                # status, spec, acceptance criteria, decision log
  inspiration/           # optional: user-provided references
```

## Files
- [brainstorm.md](brainstorm.md): intake questions, iteration loop, decision log.
- [mockup-rules.md](mockup-rules.md): HTML/CSS conventions, token mapping, states.
- [inline-preview.md](inline-preview.md): tested ways to show the mockup in the session.
- [export.md](export.md): PNG export command, naming, verification.
- [spec-template.md](spec-template.md): how to fill `SPEC.md`.
- [handoff.md](handoff.md): how implementers consume `design/` and report deviations.
