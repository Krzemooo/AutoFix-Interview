# code-reviewer — criteria

## Types
- `any`, `as X`, `!`, `@ts-ignore` → error. Statuses as a union + exhaustive `switch`.
- Dates are `Date` in the domain; JSON never leaks into the view.
- No deep imports `react-native/Libraries/*`.

## Structure, data vs view
- Logic (status, sort, filter, score, random pick) in `domain/`/`lib/` as pure functions with `today`/`rnd` as arguments.
- `app/*.tsx` thin; `components/` do not import `domain/`; `domain/` does not import RN/Expo.
- Component > ~120 lines, duplicated logic, magic numbers instead of tokens.

## Animation (UI thread)
- `sv.value` instead of `.get()/.set()` (React Compiler) → error.
- `setState` in an animation loop / gesture `onUpdate` → performance error.
- Animating `width/height/margin` instead of `transform` without a reason.
- Spring params outside `motion.*`; animation builder created in render without `useMemo`.
- RNGH v2 API (`Gesture.Pan().onStart`) mixed with v3; missing `GestureHandlerRootView`.
- Missing `ReduceMotion.System` / `useReducedMotion()`.
- `nativeID` on an element with `entering` (animation will not run).

## Haptics
- `expo-haptics` imported outside `lib/haptics.ts`.
- Haptics in gorhom `onChange`, in a loop, on scroll; repeated `warning`.
- Mismatch with the map in [rules/haptics.md](../../rules/haptics.md).

## A11y and UI
- Missing `accessibilityRole`/`accessibilityLabel` on pressables; target < 44 pt without `hitSlop`.
- Status shown by color only; a dark theme or `useColorScheme` (app is light only); color literals.
- Chart without a text alternative (`accessibilityLabel` with a summary).

## Dependencies
- Native packages installed without `npx expo install`; `victory-native` ≥43; `react-native-skia` v3.
- `package.json` changes without a reason.

## Tests
- New function in `domain/`/`lib/` without a test; tests asserting implementation instead of behavior.
