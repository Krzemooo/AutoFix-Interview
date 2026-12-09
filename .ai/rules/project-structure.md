# Project structure

Default template (expo-router) after `reset-project`: code in `src/`, alias `@/`.

```
src/
  app/          _layout.tsx (providers), index.tsx (thin: data → screen)
  data/         *.json + index.ts (JSON → domain types), images.ts (asset requires)
  domain/       types.ts, status.ts, selectors.ts — pure functions, no RN imports
  features/     home/ (HomeScreen, HealthHeader, MaintenanceCard, FilterChips)
                insights/ (InsightsSheet, CostsChart)
  components/   Text, Card, Pill, IconButton — primitives without business logic
  theme/        tokens.ts, useTheme.ts
  lib/          haptics.ts, random.ts
```

## Rules
- Views never import JSON. Only `data/index.ts` reads JSON and maps it to `domain/types.ts`
  (e.g. `dueDate: string` → `Date`). Details: [skills/local-data-json](../skills/local-data-json/README.md).
- Logic (status, sorting, filter, health score, random pick) = pure functions in `domain/` or `lib/`.
  They take `today`/`rnd` as arguments → deterministic and testable.
- `app/*.tsx` stay thin: load data, pass props. No styles, no logic.
- `features/<feature>/` groups one area's components; shared ones → `components/`.
- `components/` know nothing about the domain (no `domain/` imports).
- `domain/` never imports `react`, `react-native`, `expo-*`, `theme/`.
- UI state (drawer open, filter, picked index) lives in the screen component or a `useX` hook next to it.
- Side effects (haptics, timers) only in handlers and hooks, never in `domain/`.
- Tests next to code: `domain/status.test.ts`, `lib/random.test.ts`.
- Assets in `assets/images/`; key → `require()` mapping in `data/images.ts`.

## Dependency direction
`app → features → components → theme` and `features → domain ← data`, `features → lib`.
Never the other way around.
