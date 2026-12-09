# Stack: Expo SDK 58

## Versions (pinned by `npx expo install`)
| Package | Version | Expo Go |
|---|---|---|
| expo | ~58.x (npm latest 58.1.2) | — |
| react-native / react | 0.88.1 (template ships 0.88.2; `expo install --fix` aligns it) / 19.3.0 | — |
| react-native-reanimated | 4.7.1 | ✅ |
| react-native-worklets | 0.13.0 | ✅ |
| react-native-gesture-handler | ~3.3.0 | ✅ |
| @gorhom/bottom-sheet | 5.2.14 (pure JS) | ✅ |
| expo-haptics | ~58.0.8 | ✅ (nothing felt in simulator) |
| react-native-svg | 15.16.0 | ✅ |
| expo-image | ~58.0.19 | ✅ |
| @shopify/react-native-skia (optional) | 2.14.0 | ✅ |
| typescript | ~6.0.3 | — |

Node: 22.13+ / 24.3+ / 26+. Odd versions (23, 25) are unsupported.

## Installing
- ALWAYS `npx expo install <pkg>`. Dev deps: `npx expo install <pkg> -- -D`.
- NEVER `npm install` / `yarn add` / `pnpm add` for native packages. npm latest is
  Reanimated 4.8.1 / worklets 0.14.1 / RNGH 3.5.1 — incompatible with Expo Go native code.
- Version drift: `npx expo install --fix`, then `npx expo-doctor`.
- Expo Go compatibility without running: `npx @expo/agent-cli@latest status` (experimental).
- Package outside `bundledNativeModules` (e.g. gorhom): `expo install` takes npm latest
  `[UNVERIFIED for this case]`.

## Expo Go
- The whole stack above runs in Expo Go — no dev build needed.
- Do not disable the New Architecture: Reanimated 4 runs only on it.
- Do not add a Babel plugin by hand — `babel-preset-expo` configures worklets.
  If you must: `react-native-worklets/plugin` (not `react-native-reanimated/plugin`), last in the list.
- Expo Go on a physical iOS device requires login; the simulator does not.
- Xcode 27 replaced Simulator.app with Device Hub; `npx expo start` + `i` works.

## Do not use
- `victory-native` ≥43 — needs `react-native-skia` ≥2.15.5, incompatible with Expo Go.
  42.0.1 "probably works" `[UNVERIFIED at runtime]` — skip it anyway.
- `react-native-skia` (unscoped, v3/Graphite) — dev build only. Never together with `@shopify/react-native-skia`.
- Versions from `expo/examples` (SDK 57) or code from RA3 / RNGH2 tutorials.
- Reanimated APIs marked "Available from 4.8" or later.
- Deep imports `react-native/Libraries/*` (RN 0.87+ Strict TS API → type error).

Build the chart yourself: [skills/svg-chart](../skills/svg-chart/README.md).
