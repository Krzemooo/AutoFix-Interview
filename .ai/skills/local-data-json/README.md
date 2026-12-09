---
name: local-data-json
description: Use when adding local JSON data and mapping it to domain types, pure status logic and selectors.
---

# local-data-json

Data → domain → view, in one direction. The view never sees raw JSON.

## Layers
1. `src/data/*.json` — raw data (strings for dates).
2. `src/data/raw.ts` — `Raw*` types describing JSON; compile-time check of the shape.
3. `src/data/index.ts` — mappers `Raw* → domain`, exports typed constants.
4. `src/domain/types.ts` — domain types (discriminated unions).
5. `src/domain/status.ts`, `selectors.ts` — pure functions taking `today`.
6. `features/*` — call selectors, render results.

## Steps
1. Design the shape: [data-shape.md](data-shape.md).
2. Write types + mapper + selectors: [mapper-and-selectors.md](mapper-and-selectors.md).
3. Test `status.ts` and selectors ([agents/test-engineer/what-to-test.md](../../agents/test-engineer/what-to-test.md)).
4. Screen: `const today = new Date()` once at the top (or in a hook), passed down.

## Rules
- Parse `YYYY-MM-DD` as a LOCAL date (`new Date(y, m - 1, d)`), not `new Date(str)` (that is UTC midnight).
- Images cannot live in JSON as `require` — JSON stores a key, `data/images.ts` maps key → `require()`.
- Thresholds (`SOON_DAYS = 30`, `SOON_KM = 1000`) are named constants in `domain/`.
- Money as integers in PLN (or minor units), formatted only in the view.
