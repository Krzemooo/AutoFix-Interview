# Brainstorm

The user decides, the agent proposes and builds. Short loops, visible results, written decisions.

## Before asking
- Read `docs/product-brief.md` and [rules/theme-and-ui.md](../../rules/theme-and-ui.md).
- Check `design/` for accepted screens to stay consistent with.
- Pre-fill answers you can derive; ask only what is missing.

## Intake questions (one batch, max 6)
1. **Job:** which screen or state, and the one question it answers for the user?
2. **Data:** what real data exists (paste JSON or fields)? Which fields are must-show?
3. **Inspirations:** apps, screenshots, links. What exactly to take from each (layout, density, a component)?
4. **Brand:** colors, fonts, tone of copy, or keep the current tokens?
5. **Components:** wanted (gauge, chips, cards, sheet) and unwanted ones?
6. **Constraints:** one-handed use, dark mode, accessibility, copy length, platform specifics.

## Collect inputs
- Save user images to `design/<screen>/inspiration/NN-<source>.png`; list links in `SPEC.md` Purpose.
- For each inspiration, write one line: what you take, what you ignore. Confirm with the user.
- Use the user's data verbatim. Missing data → realistic placeholder with `data-placeholder`.
- Brand changes that touch tokens → note them as a token proposal in `SPEC.md` Open questions.

## Loop
1. Propose a direction in max 3 bullets (or 2 options A/B). Get a pick.
2. Build the smallest mockup that shows it. Preview inline ([inline-preview.md](inline-preview.md)).
3. Under the image: what changed (one line) + one closed question ("Gauge left or top? A/B").
4. Apply exactly one change per round. Re-preview.
5. Log the decision in `SPEC.md` Decision log, including rejected ideas.
6. Repeat until the user has no changes. Then ask for explicit acceptance.

## Decision log format
```md
- 2026-12-09: Health gauge left of summary, not on top (saves 120 px above the fold). User.
- 2026-12-09: Rejected: cost chart on home (belongs to the drawer). User.
```

## Variants
- Parallel ideas go to `design/<screen>/drafts/<name>.html` (not exported).
- Delete `drafts/` on acceptance; the decision log keeps the why.

## Acceptance
- Summarize the final view in 3-5 bullets, show light and dark previews, list all states.
- Accepted only on an explicit "yes / accepted" from the user. Silence or "looks ok-ish" is not acceptance.
- Then: `status: accepted`, `accepted: <date>` in `SPEC.md` → [export.md](export.md).

## Avoid
- Open questions like "what do you think?". Ask closed ones.
- Big-bang redesigns between rounds.
- Silently invented data, copy, or brand colors.
- Starting React "in parallel" before acceptance.
