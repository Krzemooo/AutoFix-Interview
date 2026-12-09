# 0019. Test pure logic with jest-expo

- Status: Accepted
- Date: 2026-12-09

## Context
The task is time-boxed. Tests should catch the bugs a driver would see (wrong status, wrong order, repeated tip, wrong dates),
not pin pixels or animation internals.

## Options
1. **Unit tests for pure functions** (`domain/`, `data/`, `lib/random`) with `jest-expo`.
2. Component tests with React Native Testing Library: need mocks for Reanimated, gestures and the bottom sheet.
3. End-to-end tests (Maestro/Detox): closest to the user, but need a runner and Java/native setup.

## Decision
Option 1: 61 tests covering status boundaries, rescheduling, urgency sort, attention items, visits, cost series,
formatting, the date shift (several dates and time zones) and `pickDifferentIndex`. Run with `npm test`.
UI behaviour was verified manually in the iOS simulator and a browser build.

## Consequences
- Fast, deterministic suite (`today` and `rnd` are injected).
- TypeScript 6 needs `"types": ["jest"]` in `tsconfig.json`; `jest-expo` lives in `devDependencies`.
- No automated UI test yet; Maestro flows are the next step once Java is available.
