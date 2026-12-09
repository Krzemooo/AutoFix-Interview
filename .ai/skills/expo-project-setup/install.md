# expo-project-setup — install

## Runtime dependencies
```bash
npx expo install @gorhom/bottom-sheet expo-haptics react-native-svg expo-image
```
Already in the default template: `react-native-reanimated`, `react-native-worklets`,
`react-native-gesture-handler`, `react-native-safe-area-context`.

Starting from `blank-typescript` instead:
```bash
npx expo install react-native-reanimated react-native-worklets \
  react-native-gesture-handler react-native-safe-area-context
```

## Dev dependencies (tests)
```bash
npx expo install jest-expo jest @types/jest @testing-library/react-native -- -D
```
Config: [agents/test-engineer/setup.md](../../agents/test-engineer/setup.md) `[UNVERIFIED for SDK 58]`.

## Optional
- `@shopify/react-native-skia` (2.14.0) — only if you really need gradients/blur. Not needed for the task.

## Never
- `npm install` / `yarn add` / `pnpm add` for native packages (the `guard-install.sh` hook blocks it).
- `victory-native`, unscoped `react-native-skia`.
- A manual Babel plugin for Reanimated/worklets.

## Verify
```bash
npx expo install --check   # versions match SDK 58
npx expo-doctor            # project health
npx expo install --fix     # repair drift
```
Expected: `react-native-reanimated 4.7.1`, `react-native-worklets 0.13.0`,
`react-native-gesture-handler ~3.3.0`, `react-native-svg 15.16.0`, `@gorhom/bottom-sheet 5.2.14`.
