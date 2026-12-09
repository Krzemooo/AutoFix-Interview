---
name: expo-project-setup
description: Use when scaffolding the Expo SDK 58 app, installing the stack, configuring tsconfig and running on iOS/Android.
---

# expo-project-setup

## Steps
1. `npx create-expo-app@latest autofix` — SDK 58, default template (expo-router, RA 4.7.1, RNGH 3.3, worklets).
2. `cd autofix && npm run reset-project` — removes the tab demo, leaves an empty `src/app`.
3. Install the rest of the stack: [install.md](install.md).
4. Set up `src/app/_layout.tsx` (providers): [agents/expo-setup/steps.md](../../agents/expo-setup/steps.md).
5. Check tsconfig (below).
6. Run on simulator/emulator: [run.md](run.md).

## tsconfig.json
```json
{
  "extends": "expo/tsconfig.base",
  "compilerOptions": {
    "strict": true,
    "noUncheckedIndexedAccess": true,
    "resolveJsonModule": true,
    "paths": { "@/*": ["./src/*"] }
  }
}
```
- Keep whatever the template already has (`include`, extra `paths`); only add missing keys.
- `resolveJsonModule` may already come from the base `[UNVERIFIED]`.

## app.json (template defaults worth keeping)
- `experiments.reactCompiler: true` → shared values via `.get()/.set()`.
- `experiments.typedRoutes: true`.
- New Architecture on (default in SDK 58) — never disable.

## Done when
- `npx expo-doctor`, `npx expo install --check`, `npx tsc --noEmit` pass.
- Empty screen renders in Expo Go on iOS and Android.
