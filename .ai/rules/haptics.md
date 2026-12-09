# Haptics

## Rules
- Components do NOT import `expo-haptics`. Only the `@/lib/haptics` wrapper
  ([skills/haptics-feedback](../skills/haptics-feedback/README.md)).
- Haptics accompany a user event or a state change — never per frame, on scroll or in a loop.
- Fire-and-forget: the wrapper catches errors, the component does not await (`void`).
- Asymmetry: opening is stronger than closing.
- Warning at most once per screen entry.

## Moment map
| Moment | Wrapper method | iOS (`expo-haptics`) |
|---|---|---|
| Tap "Open" / drawer FAB | `haptics.open()` | `impactAsync(Medium)` |
| Sheet reaches snap (optional) | `haptics.settle()` | `impactAsync(Soft)` |
| Close (gesture, backdrop) — in `onDismiss` | `haptics.close()` | `impactAsync(Light)` |
| Filter/segment change, bar selection | `haptics.select()` | `selectionAsync()` |
| "Mark as done", "Book service" | `haptics.success()` | `notificationAsync(Success)` |
| Screen with overdue insurance/inspection | `haptics.warning()` (once) | `notificationAsync(Warning)` |

- Fire open haptics in the button handler, close haptics in `onDismiss` — not in gorhom's
  `onChange` (unreliable, #2534).

## Android
- Use `performAndroidHapticsAsync(AndroidHaptics.*)` — needs no `VIBRATE` permission.
- Enum mapping (`Confirm`, `Segment_Tick`, `Context_Click`, `Gesture_End`…) `[UNVERIFIED names — check expo-haptics docs]`.

## Limitations
- iOS simulator and Android emulator feel NOTHING. Verify only on a physical device
  (Expo Go; requires login on iOS).
- iOS: Taptic Engine is silent in Low Power Mode.
- Put this in the app README — the recruiter will run the app in an emulator.
