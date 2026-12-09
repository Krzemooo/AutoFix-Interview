# TypeScript

## Config
- `"strict": true` (template extends `expo/tsconfig.base`). Never turn it off.
- Recommended: `"noUncheckedIndexedAccess": true` — array index returns `T | undefined`.
- `resolveJsonModule` for JSON imports — add it if missing `[UNVERIFIED whether expo/tsconfig.base has it]`.
- Check: `npx tsc --noEmit` must pass with zero errors before every commit.

## Banned
- No `any` (including `as any`, `@ts-ignore`). Unknown shape → `unknown` + narrowing.
- No `!` (non-null assertion) and no `as X` casts; exception: `as const`.
- No deep imports `react-native/Libraries/*` (RN 0.87+ Strict TS API).
- No `React.FC`; props as `type XProps = { ... }`.

## Domain types (`domain/types.ts`)
- Speak the domain: `Vehicle`, `MaintenanceItem`, `Status`, `Tip`, `MonthlyCost`.
- Dates are `Date` in the domain; `string` only in raw JSON.
- Statuses and variants as discriminated unions + exhaustive `switch`:

```ts
export type Status = 'ok' | 'soon' | 'overdue';
export type Due =
  | { kind: 'date'; dueDate: Date }
  | { kind: 'mileage'; dueKm: number };
export type MaintenanceItem = { id: string; label: string } & Due;

export function assertNever(x: never): never {
  throw new Error(`Unhandled variant: ${JSON.stringify(x)}`);
}
```

- Fixed sets: `as const` + derived type (`type Filter = (typeof FILTERS)[number]`).
- Check JSON shape with `satisfies` or by assigning to a `Raw*` type in `data/`.

## Imports
- Alias `@/` for `src/` (`@/domain/status`); relative only within the same folder.
- `import type { X }` for type-only imports.
- Order: libraries → `@/` → relative; no cross-layer imports (see project-structure).
- Named exports. `export default` only in route files under `src/app/` (expo-router requires it).
- Refs: new RN types (`ViewInstance` etc.) instead of old classes.
