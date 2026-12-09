---
name: new-feature
description: Use to add a feature end to end — data, domain logic, view, motion, haptics and tests.
argument-hint: <feature-name> <what the driver gets>
---

# /new-feature $ARGUMENTS

1. Restate the user value in one sentence (driver perspective). Check it fits [the product brief](../../docs/product-brief.md).
2. **Data:** extend JSON + `Raw*` types + mapper ([skills/local-data-json](../skills/local-data-json/README.md)).
3. **Domain:** types in `domain/types.ts`, pure functions/selectors with `today`/`rnd` as arguments.
4. **Tests:** cover the domain functions first ([agents/test-engineer](../agents/test-engineer/README.md)).
5. **View:** components in `src/features/<feature-name>/` ([commands/new-component.md](new-component.md)).
6. **Motion:** entering/layout animations ([skills/entering-animations](../skills/entering-animations/README.md)).
7. **Haptics:** pick moments from [rules/haptics.md](../rules/haptics.md); none outside the map without a reason.
8. **Route:** new screen? Add `src/app/<route>.tsx` (thin, default export).
9. Run [run-checks.md](run-checks.md), then [review.md](review.md).
10. Update the app README (feature list, "what's next" if anything was cut).
11. Commit in logical steps: `feat(<feature-name>): ...`, `test(<feature-name>): ...`.
