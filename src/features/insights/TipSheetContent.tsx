import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { FadeIn, LayoutAnimationConfig, ReduceMotion } from 'react-native-reanimated';

import { AppText } from '@/components/AppText';
import { Icon } from '@/components/Icon';
import { PressableScale } from '@/components/PressableScale';
import type { CostPoint, Tip } from '@/domain/types';
import { colors, motion, radii, sizes, spacing } from '@/theme/tokens';

import { CostsChart } from './CostsChart';
import { TipIllustration } from './TipIllustration';

type TipSheetContentProps = {
  tip: Tip;
  points: readonly CostPoint[];
  onClose: () => void;
  /** Omitted when there is no other tip to show. */
  onNextTip?: () => void;
};

// Open cascade: header → illustration → text → chart → button. Builders are created once.
// Fade only: the sheet already slides in, so the content does not travel a second time
// (and moving children would make the dynamically sized sheet re-measure mid-animation).
const enterAt = (order: number) =>
  FadeIn.duration(motion.fadeDuration)
    .delay(order * motion.stagger)
    .reduceMotion(ReduceMotion.System);
const enterHeader = enterAt(0);
const enterArt = enterAt(1);
const enterBody = enterAt(2);
const enterChart = enterAt(3);
const enterButton = enterAt(4);

// "Next tip": the new tip replaces the old one in place and fades in. No exiting copy: two overlapping
// paragraphs of different length read as a glitch (and Reanimated web leaves exiting views behind).
const swapIn = FadeIn.duration(motion.fadeDuration).reduceMotion(ReduceMotion.System);

/** Re-keys on every tip so the new content fades in; skipEntering avoids a second fade on top of the open cascade. */
function SwapFade({ swapKey, children }: { swapKey: string; children: ReactNode }) {
  return (
    <LayoutAnimationConfig skipEntering>
      <Animated.View key={swapKey} entering={swapIn}>
        {children}
      </Animated.View>
    </LayoutAnimationConfig>
  );
}

/** Drawer body: pure props, so it renders and tests without the modal. */
export function TipSheetContent({ tip, points, onClose, onNextTip }: TipSheetContentProps) {
  return (
    <View style={styles.root} accessibilityViewIsModal>
      <Animated.View entering={enterHeader} style={styles.head}>
        <View style={styles.tile}>
          <Icon name="bulb" color="onAccent" />
        </View>
        <View style={styles.grow}>
          <AppText variant="caption" color="textMuted">
            Mechanic tip
          </AppText>
          <SwapFade swapKey={tip.id}>
            <AppText variant="headline" accessibilityRole="header">
              {tip.title}
            </AppText>
          </SwapFade>
        </View>
        <PressableScale onPress={onClose} accessibilityRole="button" accessibilityLabel="Close tip" style={styles.close}>
          <Icon name="x" size={18} />
        </PressableScale>
      </Animated.View>

      <Animated.View entering={enterArt}>
        <SwapFade swapKey={tip.id}>
          <TipIllustration image={tip.image} />
        </SwapFade>
      </Animated.View>

      <Animated.View entering={enterBody}>
        <SwapFade swapKey={tip.id}>
          <AppText variant="body">{tip.body}</AppText>
        </SwapFade>
      </Animated.View>

      <Animated.View entering={enterChart}>
        <CostsChart points={points} />
      </Animated.View>

      {onNextTip && (
        <Animated.View entering={enterButton}>
          <PressableScale onPress={onNextTip} accessibilityRole="button" accessibilityLabel="Next tip" style={styles.button}>
            <Icon name="next" size={20} color="onSolid" />
            <AppText variant="headline" color="onSolid">
              Next tip
            </AppText>
          </PressableScale>
        </Animated.View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  root: { gap: spacing.lg },
  head: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  tile: {
    width: sizes.touch,
    height: sizes.touch,
    borderRadius: radii.md,
    backgroundColor: colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
  },
  grow: { flex: 1 },
  close: {
    width: sizes.touch,
    height: sizes.touch,
    borderRadius: radii.pill,
    backgroundColor: colors.surfaceAlt,
    alignItems: 'center',
    justifyContent: 'center',
  },
  button: {
    minHeight: sizes.button,
    borderRadius: radii.pill,
    backgroundColor: colors.solid,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
  },
});
