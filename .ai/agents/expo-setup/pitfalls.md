# expo-setup — pitfalls

| # | Symptom | Cause | Fix |
|---|---|---|---|
| 1 | Expo Go crash / Reanimated-worklets "mismatch" | `npm install` pulled RA 4.8.1 / worklets 0.14.1 / RNGH 3.5.1 | `npx expo install --fix` |
| 2 | Babel plugin error | manually added `react-native-reanimated/plugin` | remove it; `babel-preset-expo` handles it |
| 3 | Reanimated does not work | New Architecture disabled | keep it on (RA 4 = New Arch only) |
| 4 | Dead gestures, sheet does not move | no `GestureHandlerRootView` in `_layout` | wrap the root (see steps) |
| 5 | v2 gesture does not cooperate with v3 | mixing `Gesture.Pan()` and `usePanGesture` | v3 API only |
| 6 | Dozens of warnings from gorhom | RA ≥4.6 (#2785) | `LogBox.ignoreLogs([...])` + README note |
| 7 | Pressable inside the sheet ignores taps (Android) | RN touchables in gorhom | touchables from `@gorhom/bottom-sheet` or RNGH |
| 8 | Skia conflict | `@shopify/react-native-skia` + `react-native-skia` | keep only `@shopify/...` 2.14.0 or none |
| 9 | Type errors after importing `react-native/Libraries` | RN 0.87+ Strict TS API | import from `react-native` |
| 10 | Jest cannot resolve `@/` | Jest does not read tsconfig paths | `moduleNameMapper` |
| 11 | Tooling refuses to run | Node 23/25 | Node LTS (22/24) |
| 12 | No haptics | simulator/emulator | test on a phone; README note |
| 13 | Wrong versions copied from examples | `expo/examples` are on SDK 57 | versions only from rules/expo-stack.md |

Xcode 27: Simulator.app → Device Hub; SDK 58 CLI supports it, installing Expo Go on the simulator
is automatic `[UNVERIFIED for Device Hub]`.
