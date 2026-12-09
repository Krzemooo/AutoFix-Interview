import {
  BottomSheetBackdrop,
  BottomSheetModal,
  BottomSheetScrollView,
  type BottomSheetBackdropProps,
} from '@gorhom/bottom-sheet';
import { useImperativeHandle, useRef, useState, type Ref } from 'react';
import { StyleSheet } from 'react-native';
import { Easing, ReduceMotion, type WithTimingConfig } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { costs, tips } from '@/data';
import { costSeries } from '@/domain/selectors';
import type { CostPoint } from '@/domain/types';
import { haptics } from '@/lib/haptics';
import { pickDifferentIndex } from '@/lib/random';
import { colors, motion, radii, spacing } from '@/theme/tokens';

import { TipSheetContent } from './TipSheetContent';

export type TipSheetHandle = { open: () => void };

type TipSheetProps = { ref: Ref<TipSheetHandle> };

/** Fixed when the sheet opens (never during render), so nothing changes mid-animation. */
type SheetState = { tipIndex: number; points: readonly CostPoint[] };

// Grabber size from design/home/mockup-drawer.html (.grabber).
const GRABBER_WIDTH = 36;
const GRABBER_HEIGHT = 5;

// Timing, not a spring: the drawer glides in and decelerates to rest with zero overshoot (user decision).
const sheetTiming: WithTimingConfig = {
  duration: motion.sheetDuration,
  easing: Easing.out(Easing.cubic),
  reduceMotion: ReduceMotion.System,
};

function Backdrop(props: BottomSheetBackdropProps) {
  return (
    <BottomSheetBackdrop
      {...props}
      style={[props.style, styles.backdrop]}
      opacity={1}
      appearsOnIndex={0}
      disappearsOnIndex={-1}
      pressBehavior="close"
      accessibilityLabel="Close tip"
      accessibilityHint="Closes the mechanic tip"
    />
  );
}

/** Mechanic tip drawer. Every close path (swipe, backdrop, close button) ends in `onDismiss`: one haptic. */
export function TipSheet({ ref }: TipSheetProps) {
  const modalRef = useRef<BottomSheetModal>(null);
  const insets = useSafeAreaInsets();
  const [sheet, setSheet] = useState<SheetState | null>(null);

  useImperativeHandle(ref, () => ({
    open: () => {
      setSheet({
        tipIndex: pickDifferentIndex(tips.length, sheet?.tipIndex ?? null),
        points: costSeries(costs, new Date()),
      });
      haptics.open();
      modalRef.current?.present();
    },
  }));

  const tip = sheet === null ? undefined : tips[sheet.tipIndex];

  const handleNextTip = (current: SheetState) => {
    haptics.select();
    setSheet({ ...current, tipIndex: pickDifferentIndex(tips.length, current.tipIndex) });
  };

  return (
    <BottomSheetModal
      ref={modalRef}
      enableDynamicSizing
      enablePanDownToClose
      animationConfigs={sheetTiming}
      overrideReduceMotion={ReduceMotion.System}
      topInset={insets.top}
      backdropComponent={Backdrop}
      backgroundStyle={styles.background}
      handleStyle={styles.handle}
      handleIndicatorStyle={styles.grabber}
      // The default (accessible container) would hide the whole content from screen readers.
      accessible={false}
      onDismiss={haptics.close}
    >
      <BottomSheetScrollView contentContainerStyle={[styles.content, { paddingBottom: insets.bottom + spacing.sm }]}>
        {sheet !== null && tip !== undefined && (
          <TipSheetContent
            tip={tip}
            points={sheet.points}
            onClose={() => modalRef.current?.dismiss()}
            onNextTip={tips.length > 1 ? () => handleNextTip(sheet) : undefined}
          />
        )}
      </BottomSheetScrollView>
    </BottomSheetModal>
  );
}

const styles = StyleSheet.create({
  backdrop: { backgroundColor: colors.backdrop },
  background: {
    backgroundColor: colors.surface,
    borderRadius: 0,
    borderTopLeftRadius: radii.xl,
    borderTopRightRadius: radii.xl,
  },
  handle: { paddingTop: spacing.sm, paddingBottom: 0 },
  grabber: { width: GRABBER_WIDTH, height: GRABBER_HEIGHT, borderRadius: radii.pill, backgroundColor: colors.handle },
  content: { paddingHorizontal: spacing.lg, paddingTop: spacing.lg },
});
