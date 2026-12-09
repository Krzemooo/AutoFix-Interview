import * as Haptics from 'expo-haptics';
import { Platform } from 'react-native';

const { ImpactFeedbackStyle: Impact, NotificationFeedbackType: Notify, AndroidHaptics: A } = Haptics;

function run(ios: () => Promise<void>, android: Haptics.AndroidHaptics): void {
  const pending = Platform.OS === 'android' ? Haptics.performAndroidHapticsAsync(android) : ios();
  // Best effort: unsupported devices, simulators and Low Power Mode reject; haptics must never break UX.
  pending.catch(() => {});
}

/** Semantic haptics. Components call these, never expo-haptics directly. */
export const haptics = {
  open: () => run(() => Haptics.impactAsync(Impact.Medium), A.Context_Click),
  close: () => run(() => Haptics.impactAsync(Impact.Light), A.Gesture_End),
  select: () => run(() => Haptics.selectionAsync(), A.Segment_Tick),
  success: () => run(() => Haptics.notificationAsync(Notify.Success), A.Confirm),
  warning: () => run(() => Haptics.notificationAsync(Notify.Warning), A.Reject),
} as const;
