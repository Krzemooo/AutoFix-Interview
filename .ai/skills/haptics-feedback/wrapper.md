# haptics-feedback — `src/lib/haptics.ts`

```ts
import * as Haptics from 'expo-haptics';
import { Platform } from 'react-native';

const { ImpactFeedbackStyle: Impact, NotificationFeedbackType: Notify, AndroidHaptics: A } = Haptics;

const run = (ios: () => Promise<void>, android: Haptics.AndroidHaptics) => {
  const p = Platform.OS === 'android' ? Haptics.performAndroidHapticsAsync(android) : ios();
  p.catch(() => {}); // haptics are best-effort; unsupported device or Low Power Mode
};

export const haptics = {
  open: () => run(() => Haptics.impactAsync(Impact.Medium), A.Context_Click),
  settle: () => run(() => Haptics.impactAsync(Impact.Soft), A.Segment_Tick),
  close: () => run(() => Haptics.impactAsync(Impact.Light), A.Gesture_End),
  select: () => run(() => Haptics.selectionAsync(), A.Segment_Tick),
  success: () => run(() => Haptics.notificationAsync(Notify.Success), A.Confirm),
  warning: () => run(() => Haptics.notificationAsync(Notify.Warning), A.Reject),
} as const;
```

`[UNVERIFIED]` exact `AndroidHaptics` member names and return type of `performAndroidHapticsAsync` —
check docs.expo.dev/versions/latest/sdk/haptics before use; `tsc` will flag mismatches.

## Usage
```tsx
<Chip label="Urgent" selected={filter === 'urgent'}
  onPress={() => { haptics.select(); setFilter('urgent'); }} />
```

## Web / tests
- Web is not a target; if needed, `Platform.OS === 'web'` → no-op.
- Jest: mock `@/lib/haptics` with `jest.fn()` per method.
