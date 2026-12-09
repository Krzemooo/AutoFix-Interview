# 0002. Default template with Expo Router, one route

- Status: Accepted
- Date: 2026-12-09

## Context
The task asks for one home screen. We still want a structure that a real product (more screens, deep links) would grow from,
and the providers (gesture root, bottom-sheet provider) need one obvious place.

## Options
1. **Default `create-expo-app` template (Expo Router) + `reset-project`**: file-based routing, typed routes, root `_layout`.
2. `blank-typescript` with a single `App.tsx`: smallest, but a rewrite once a second screen arrives.
3. React Navigation set up by hand: flexible, more boilerplate for one screen.

## Decision
Option 1. `src/app/_layout.tsx` holds `GestureHandlerRootView` → `BottomSheetModalProvider` → `Stack` (no header);
`src/app/index.tsx` only renders `HomeScreen`.

## Consequences
- Routes stay thin; feature code lives outside `src/app/`.
- Adding detail screens later (hotspot or tile details) is a new file, not a refactor.
- Template extras we do not use (`@expo/ui`, `expo-glass-effect`, web support) remain as dependencies.
