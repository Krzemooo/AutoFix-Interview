# bottom-sheet-drawer — pitfalls

| Issue | Symptom | Mitigation |
|---|---|---|
| [#2785](https://github.com/gorhom/react-native-bottom-sheet/issues/2785) | Works with RA 4.7.1 + RNGH 3.3.0 but floods "[Reanimated] Dependencies should only be used on the web" warnings (RA ≥4.6); repo stale since 2026-05 | `LogBox.ignoreLogs([...])` for that exact message; document in README |
| [#2811](https://github.com/gorhom/react-native-bottom-sheet/pull/2811) | Wrong semver range in peerDeps; Snack fails to install | Local `npx expo install` works (npm 11 resolves without ERESOLVE); do not demo in Snack |
| [#2764](https://github.com/gorhom/react-native-bottom-sheet/issues/2764) | Closed but mounted `BottomSheet` + backdrop blocks touches on some Androids | Use `BottomSheetModal` (unmounts after close) `[UNVERIFIED that it fully avoids it]` |
| [#2534](https://github.com/gorhom/react-native-bottom-sheet/issues/2534) | `onChange` does not always fire | Haptics in the button handler and `onDismiss` |

## Others
- Missing `BottomSheetModalProvider` → `present()` does nothing.
- Missing `GestureHandlerRootView` → no pan, no swipe-to-close.
- RN `Pressable` / horizontal lists inside the sheet unresponsive on Android → gorhom touchables / RNGH lists.
- Picking the tip inside the sheet render → text changes during animation. Pick before `present()`.
- AI-generated code with `Gesture.Pan().onStart` (RNGH v2) in the custom sheet → rewrite to `usePanGesture`.
- gorhom README still says "Reanimated v3 & Gesture Handler v2" — ignore; versions from rules/expo-stack.md.
