import { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { ReduceMotion, useAnimatedStyle, useSharedValue, withDelay, withSpring } from 'react-native-reanimated';

import { AppText } from '@/components/AppText';
import { formatNumber, formatPln } from '@/domain/format';
import { costTotal } from '@/domain/selectors';
import type { CostPoint } from '@/domain/types';
import { colors, motion, radii, spacing } from '@/theme/tokens';

type CostsChartProps = { points: readonly CostPoint[] };
type CostBarProps = { point: CostPoint; index: number; height: number };

// Plot geometry from design/home/mockup-drawer.html (.bars / .bar i).
const PLOT_HEIGHT = 124;
const BAR_MAX_HEIGHT = 100;
const BAR_STUB_HEIGHT = 3;
const AXIS_WIDTH = 1.5;

const barSpring = { ...motion.spring.chart, reduceMotion: ReduceMotion.System };

function barHeight(value: number, max: number): number {
  return Math.max(BAR_STUB_HEIGHT, (value / max) * BAR_MAX_HEIGHT);
}

function chartSummary(points: readonly CostPoint[], total: number): string {
  const highest = points.reduce<CostPoint | undefined>((top, p) => (top === undefined || p.value > top.value ? p : top), undefined);
  const summary = `Running costs, last ${points.length} months: ${formatPln(total)} in total`;
  return highest !== undefined && highest.value > 0 ? `${summary}, highest ${formatPln(highest.value)} in ${highest.label}` : summary;
}

/** Bar grows from the baseline (scaleY) and its value label rides on top of it; no layout animation. */
function CostBar({ point, index, height }: CostBarProps) {
  const progress = useSharedValue(0);

  useEffect(() => {
    progress.set(withDelay(index * motion.stagger, withSpring(1, barSpring), ReduceMotion.System));
  }, [progress, index]);

  // Clamped: the spring may start below 0 / overshoot past 1.
  const barStyle = useAnimatedStyle(() => ({ transform: [{ scaleY: Math.max(0, progress.get()) }] }));
  const labelStyle = useAnimatedStyle(() => {
    const p = Math.max(0, progress.get());
    return { opacity: Math.min(1, p), transform: [{ translateY: height * (1 - p) }] };
  });

  return (
    <View style={styles.column}>
      <Animated.View style={labelStyle}>
        <AppText variant="label" color={point.current ? 'accentText' : 'text'}>
          {formatNumber(point.value)}
        </AppText>
      </Animated.View>
      <Animated.View style={[styles.bar, point.current && styles.barCurrent, { height }, barStyle]} />
    </View>
  );
}

/** Running costs for the last months; the whole chart is one image for screen readers. */
export function CostsChart({ points }: CostsChartProps) {
  const total = costTotal(points);
  const max = Math.max(1, ...points.map((p) => p.value));

  return (
    <View style={styles.panel} accessible accessibilityRole="image" accessibilityLabel={chartSummary(points, total)}>
      <View style={styles.top}>
        <View>
          <AppText variant="caption" color="textMuted">
            Running costs · last {points.length} months
          </AppText>
          <AppText variant="title">{formatPln(total)}</AppText>
        </View>
        <View style={styles.legend}>
          <View style={styles.legendDot} />
          <AppText variant="caption" color="textMuted">
            This month
          </AppText>
        </View>
      </View>
      <View style={styles.plot}>
        {points.map((point, i) => (
          <CostBar key={point.key} point={point} index={i} height={barHeight(point.value, max)} />
        ))}
      </View>
      <View style={styles.months}>
        {points.map((point) => (
          <AppText
            key={point.key}
            variant="caption"
            color={point.current ? 'accentText' : 'textMuted'}
            style={[styles.month, point.current && styles.monthCurrent]}
          >
            {point.label}
          </AppText>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  panel: { backgroundColor: colors.bg, borderRadius: radii.lg, padding: spacing.lg, gap: spacing.sm },
  top: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: spacing.sm },
  legend: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs },
  legendDot: { width: spacing.sm, height: spacing.sm, borderRadius: radii.pill, backgroundColor: colors.accent },
  plot: {
    height: PLOT_HEIGHT,
    flexDirection: 'row',
    alignItems: 'flex-end',
    borderBottomWidth: AXIS_WIDTH,
    borderBottomColor: colors.chartAxis,
  },
  column: { flex: 1, alignItems: 'center', gap: spacing.xs },
  bar: {
    width: '64%',
    borderTopLeftRadius: radii.sm,
    borderTopRightRadius: radii.sm,
    backgroundColor: colors.chartBar,
    transformOrigin: 'bottom',
  },
  barCurrent: { backgroundColor: colors.accent },
  months: { flexDirection: 'row' },
  month: { flex: 1, textAlign: 'center' },
  monthCurrent: { fontWeight: '700' },
});
