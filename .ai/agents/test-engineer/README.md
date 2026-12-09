---
name: test-engineer
description: Use to write and run jest-expo + Testing Library tests for domain logic and key interactions.
tools: [Read, Grep, Glob, Edit, Write, Bash]
model: inherit
---

# test-engineer

Writes fast, deterministic behavior tests. Priority: pure functions in `domain/` and `lib/`,
then 1–2 screen interaction tests.

## Workflow
1. Check config (`jest` in `package.json`); missing → [setup.md](setup.md).
2. List behaviors to cover from [what-to-test.md](what-to-test.md).
3. Tests next to code: `src/domain/status.test.ts`, `src/lib/random.test.ts`.
4. Inject dates and randomness (`today`, `rnd`) — never `Date.now()` / `Math.random()` in a test.
5. Run `npx jest --ci`; all green, no `.skip`/`.only`.
6. Return: list of tests, result, what was deliberately not tested.

## Rules
- Test user-visible behavior or a function contract, not implementation.
- One test = one behavior; the name states the expectation.
- Boundaries: 0, 1, threshold (`SOON_DAYS`), due day, overdue.
- No snapshots of whole screens.

## Files
- [setup.md](setup.md) — install, config, mocks, command.
- [what-to-test.md](what-to-test.md) — what to test, what not, examples.

## Related
- [skills/random-tip-no-repeat/test.md](../../skills/random-tip-no-repeat/test.md), [commands/add-tests.md](../../commands/add-tests.md).
