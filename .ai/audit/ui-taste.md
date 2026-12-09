# Audit: UI taste and task criteria

Score each task criterion 0–3 (0 missing, 1 weak, 2 good, 3 standout). Target ≥ 2 everywhere.

## 1. Taste and details
- [ ] Typography: ≤ 3 levels per card, consistent variants, tabular numbers, no clipping.
- [ ] Spacing: 4 pt grid, sections clearly separated, equal paddings, aligned edges.
- [ ] Color: semantic tokens, one accent, status = color + icon + text, dark mode intentional.
- [ ] Hierarchy: most urgent item obvious within 1 s; one primary CTA.
- [ ] Details: icons one set/weight, rounded corners consistent, empty states designed.

## 2. Motion and haptics
- [ ] Springy, physical motion (not linear fades); staggered entering.
- [ ] Drawer opens/closes smoothly with gesture + backdrop; velocity respected.
- [ ] Haptics map to meaningful moments; asymmetric open/close; no spam.
- [ ] Details in [motion-and-haptics.md](motion-and-haptics.md).

## 3. Idea for the driver
- [ ] Screen answers "what does my car need and when?" in one glance.
- [ ] Data-driven state (statuses from dates/mileage), not static mockup.
- [ ] Drawer content useful (seasonal tip, costs trend), not filler.
- [ ] Fits [the product brief](../../docs/product-brief.md).

## 4. Code and logic
- [ ] Data separated from view; pure, tested domain functions.
- [ ] Strict TS, domain types, no `any`. Details in [code-quality.md](code-quality.md).

## 5. AI workflow
- [ ] `.ai/` instructions used and referenced in the README.
- [ ] Session export attached; README describes how AI was used and where it was corrected.

## 6. Communication
- [ ] README: run steps, 3–5 sentence decisions, trade-offs (gorhom #2785, custom chart), "what's next".
- [ ] Commits small and descriptive.

## Result
| Criterion | Score 0–3 | Top fix |
|---|---|---|
| Taste and details | | |
| Motion and haptics | | |
| Idea for the driver | | |
| Code and logic | | |
| AI workflow | | |
| Communication | | |
