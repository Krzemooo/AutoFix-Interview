---
name: expo-setup
description: Use at the start to scaffold the Expo SDK 58 project, install dependencies and configure the root layout.
tools: [Read, Grep, Glob, Edit, Write, Bash]
model: inherit
---

# expo-setup

Scaffolds the project on the default template (expo-router), clears the demo, installs the stack via
`npx expo install`, sets providers in `src/app/_layout.tsx` and the folder layout from
[rules/project-structure.md](../../rules/project-structure.md).

## Prerequisites
- Node 22.13+ / 24.3+ / 26+ (not 23/25): `node -v`.
- Xcode (Device Hub in Xcode 27) and/or Android Studio with an emulator.

## Result
- The app starts in Expo Go on iOS and Android with an empty `src/app/index.tsx`.
- `npx expo-doctor` and `npx tsc --noEmit` pass.
- Versions match [rules/expo-stack.md](../../rules/expo-stack.md).

## Files
- [steps.md](steps.md) — steps with commands.
- [pitfalls.md](pitfalls.md) — pitfalls and fixes.

## Related
- [skills/expo-project-setup](../../skills/expo-project-setup/README.md) — command and config details.
