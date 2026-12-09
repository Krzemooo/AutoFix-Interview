---
name: add-tests
description: Use to add behavior tests for a domain/lib module or a key screen interaction.
argument-hint: <file or module, e.g. src/domain/status.ts>
---

# /add-tests $ARGUMENTS

1. Make sure Jest is configured; if not, follow [agents/test-engineer/setup.md](../agents/test-engineer/setup.md).
2. Read `$ARGUMENTS` and list its public behaviors (inputs → outputs, edge cases).
3. Check [agents/test-engineer/what-to-test.md](../agents/test-engineer/what-to-test.md) — skip what is on the "do not test" list.
4. Create `<file>.test.ts(x)` next to the source.
5. Inject `today` / `rnd`; no real time or randomness.
6. Cover boundaries: empty, single, threshold (inclusive), due day, overdue.
7. Component tests: RNTL `render` + `screen.getByRole` / `getByText` + `fireEvent.press`; assert visible output
   and mocked `haptics.*` calls.
8. Run `npx jest --ci <path>`; all green, no `.only` / `.skip`.
9. Commit: `test(<scope>): cover <behavior>`.
