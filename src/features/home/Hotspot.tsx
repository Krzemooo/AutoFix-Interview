import { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, {
  Extrapolation,
  interpolate,
  ReduceMotion,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';

import { AppText } from '@/components/AppText';
import { Icon } from '@/components/Icon';
import { shortLabel, statusLabel } from '@/domain/format';
import type { MaintenanceType, Status } from '@/domain/types';
import { colors, motion, radii, sizes, spacing, statusColors, typography } from '@/theme/tokens';

import { STATUS_GLYPH_STROKE, statusIcon, withAlpha } from './visuals';

type UrgentStatus = Exclude<Status, 'ok'>;

type HotspotProps = { label: string; type: MaintenanceType; status: Status };

// Marker geometry from the mockup (.spot .dot): 12 pt dot, 28 pt marker with a status ring and a soft halo.
const DOT = spacing.md;
const MARKER = spacing.xl + spacing.xs;
const MARKER_ICON = 15;
const RING = 2.5;
const HALO = 7;
const HALO_ALPHA = 0.28;
const DOT_RING = 3;
const TAG_RING = 2;
const SHRUNK = DOT / MARKER;

const spring = { ...motion.spring.pop, reduceMotion: ReduceMotion.System };

/** Spoken status: "Winter tires: overdue", "Brake pads: OK". */
function accessibilityText(label: string, status: Status): string {
  const spoken = statusLabel(status);
  return `${label}: ${status === 'ok' ? spoken : spoken.toLowerCase()}`;
}

/** Maintenance marker on the car: a dot when OK, an enlarged icon marker with a tag when it needs attention. */
export function Hotspot({ label, type, status }: HotspotProps) {
  // The marker keeps its last urgent colour while it shrinks away after "Done".
  const [urgent, setUrgent] = useState<UrgentStatus>(status === 'ok' ? 'soon' : status);
  if (status !== 'ok' && status !== urgent) setUrgent(status);

  const attention = useSharedValue(status === 'ok' ? 0 : 1);
  useEffect(() => {
    attention.set(withSpring(status === 'ok' ? 0 : 1, spring));
  }, [attention, status]);

  const markerStyle = useAnimatedStyle(() => ({
    opacity: interpolate(attention.get(), [0, 1], [0, 1], Extrapolation.CLAMP),
    transform: [{ scale: interpolate(attention.get(), [0, 1], [SHRUNK, 1]) }],
  }));
  const dotStyle = useAnimatedStyle(() => ({
    opacity: interpolate(attention.get(), [0, 1], [1, 0], Extrapolation.CLAMP),
  }));

  const { fg, soft } = statusColors[urgent];

  return (
    <View style={styles.spot} accessible accessibilityLabel={accessibilityText(label, status)}>
      <Animated.View style={[styles.dot, dotStyle]} />
      <Animated.View
        style={[
          styles.marker,
          {
            boxShadow: [
              { offsetX: 0, offsetY: 0, spreadDistance: RING, color: fg },
              { offsetX: 0, offsetY: 0, spreadDistance: HALO, color: withAlpha(fg, HALO_ALPHA) },
            ],
          },
          markerStyle,
        ]}
      >
        <Icon name={statusIcon[urgent]} size={MARKER_ICON} color={fg} strokeWidth={STATUS_GLYPH_STROKE} />
      </Animated.View>
      <View style={styles.tagSlot} pointerEvents="none">
        <Animated.View style={[styles.tag, { backgroundColor: soft }, markerStyle]}>
          <AppText variant="caption" numberOfLines={1} style={[styles.tagText, { color: fg }]}>
            {shortLabel(type)}
          </AppText>
        </Animated.View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  spot: {
    width: sizes.touch,
    height: sizes.touch,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dot: {
    position: 'absolute',
    width: DOT,
    height: DOT,
    borderRadius: radii.pill,
    backgroundColor: statusColors.ok.fg,
    boxShadow: [{ offsetX: 0, offsetY: 0, spreadDistance: DOT_RING, color: colors.surface }],
  },
  marker: {
    width: MARKER,
    height: MARKER,
    borderRadius: radii.pill,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  // Wider than the spot so the tag can centre itself above it without a measured width.
  tagSlot: {
    position: 'absolute',
    bottom: '100%',
    left: -sizes.touch,
    right: -sizes.touch,
    alignItems: 'center',
  },
  tag: {
    paddingVertical: spacing.xs / 2,
    paddingHorizontal: spacing.sm,
    borderRadius: radii.pill,
    boxShadow: [{ offsetX: 0, offsetY: 0, spreadDistance: TAG_RING, color: colors.surface }],
  },
  tagText: { fontWeight: typography.title.fontWeight },
});
