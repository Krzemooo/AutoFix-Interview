# Code style

## Naming
- Components: `PascalCase.tsx`, one exported component per file (`MaintenanceCard.tsx`).
- Hooks: `useCamelCase.ts`; functions and variables: `camelCase`; module constants: `UPPER_SNAKE` (`SOON_DAYS`).
- Booleans: `is*`, `has*`, `should*`. Handlers: `on*` in props, `handle*` inside.
- Identifiers, comments and UI copy in English ([language.md](language.md)).
- Domain names over technical ones: `overdueItems`, not `filteredArr2`.

## Components
- Target ≤ ~120 lines. More → extract a subcomponent or a `useX` hook.
- Presentational components have no side effects; logic in `domain/`, effects in hooks/handlers.
- Styles: `StyleSheet.create` at the bottom of the file or token-based styles; no inline literals except dynamic ones.
- Lists > ~20 items: `FlatList`; below that `map` is fine.
- List keys: stable `id`, never the index.

## Comments
- Do not comment the obvious ("// set state"). Comment the "why": trade-off, issue link (#2785).
- No commented-out code, `console.log`, dead exports, `TODO` without a plan.

## Commits
- Conventional Commits: `feat(home): add maintenance status cards`.
- Types: `feat`, `fix`, `refactor`, `test`, `chore`, `docs`, `style`.
- One logical change per commit; subject ≤ 72 chars, imperative mood.
- Before committing: [commands/run-checks.md](../commands/run-checks.md).
