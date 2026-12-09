# Audit: code quality

## TypeScript
- [ ] `npx tsc --noEmit` → 0 errors; `strict: true`.
- [ ] No `any`, `as X` (except `as const`), `!`, `@ts-ignore`.
- [ ] Domain types + discriminated unions for status/due; exhaustive `switch` with `assertNever`.
- [ ] Dates are `Date` in the domain, parsed as local dates.

## Structure
- [ ] Folders per [rules/project-structure.md](../rules/project-structure.md).
- [ ] Views never import JSON; `data/index.ts` maps to domain types.
- [ ] Logic (status, sort, filter, score, random pick) is pure, in `domain/`/`lib/`, takes `today`/`rnd`.
- [ ] `app/*.tsx` thin; `components/` free of domain imports; `domain/` free of RN/Expo imports.
- [ ] Components ≤ ~120 lines; no duplicated logic.

## Style
- [ ] Tokens only (no hex/size literals in components).
- [ ] Naming per [rules/code-style.md](../rules/code-style.md); domain names.
- [ ] No dead code, `console.log`, commented-out code, obvious comments.
- [ ] Lint clean (`npm run lint`).

## Tests
- [ ] `npx jest --ci` green.
- [ ] Covered: `pickDifferentIndex`, `daysUntil`, `statusFor` (thresholds), `sortByUrgency`, `filterItems`, mapper.
- [ ] No tests of animation values, library internals, snapshots.

## Dependencies
- [ ] All native packages installed via `npx expo install`; `npx expo install --check` passes.
- [ ] `npx expo-doctor` passes.
- [ ] No `victory-native`, no unscoped `react-native-skia`, no unused packages.
- [ ] Warning silencing limited to the exact #2785 message, documented.

## Git
- [ ] Conventional, small commits; no secrets, no build artifacts committed.
