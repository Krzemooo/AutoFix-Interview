# 0003. Layered `src/` structure: data → domain → features

- Status: Accepted
- Date: 2026-12-09

## Context
Grading looks at "readable structure, types, data separated from the view". The screen has real logic
(statuses from dates and mileage, sorting, counts, formatting, random tips) that should be testable without React.

## Options
1. **Layers**: `data/` (JSON + mappers), `domain/` (types + pure functions), `features/` (screens and their parts),
   `components/` (domain-free primitives), `theme/` (tokens), `lib/` (haptics, random).
2. Feature folders only, each with its own data and logic: fewer folders, logic mixed with views.
3. State library (Zustand/Redux) as the centre: overkill for one screen with local state.

## Decision
Option 1, with one-way dependencies: `app → features → components → theme`, `features → domain ← data`, `features → lib`.
Views never import JSON; `domain/` never imports React or Expo; functions take `today`/`rnd` as arguments.

## Consequences
- Domain logic has 61 unit tests and no UI mocking ([0019](0019-test-pure-logic-with-jest-expo.md)).
- Swapping JSON for an API later touches `data/` only.
- More files than a single-screen app strictly needs; each stays small.
