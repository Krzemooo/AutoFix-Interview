# 0001. Expo SDK 58 and Expo Go, installs only via `npx expo install`

- Status: Accepted
- Date: 2026-12-09

## Context
The task requires React Native with Expo and TypeScript, started with `npx expo start` in a simulator.
Reviewers must run it without native tooling surprises. The libraries we want (Reanimated, Gesture Handler,
bottom sheet, SVG, haptics) move fast; npm `latest` was already ahead of what Expo Go 58 ships
(Reanimated 4.8.1 vs 4.7.1, Gesture Handler 3.5.1 vs 3.3.0).

## Options
1. **Expo SDK 58 + Expo Go**: no native build, everything must be in Expo Go's bundled modules.
2. Expo SDK 58 + development build: any native library (e.g. Skia v3), but reviewers need Xcode/Gradle builds.
3. Older SDK with more tutorials: stale APIs, worse fit with current docs and Xcode 27.

## Decision
Option 1. All packages are added with `npx expo install`, which pins Expo Go-compatible versions.
The template's React Native 0.88.2 was aligned to 0.88.1 with `npx expo install --fix` so `expo-doctor` passes 20/20.

## Consequences
- `npm install && npx expo start` is enough for a reviewer; no native build step.
- Libraries needing newer native code are excluded (see [0013](0013-custom-svg-chart.md)).
- A hook (`.ai/hooks/guard-install.sh`) and a rule stop agents from using `npm install <native-pkg>`.
