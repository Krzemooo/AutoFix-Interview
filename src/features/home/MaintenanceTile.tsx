import { StyleSheet, View } from 'react-native';
import Animated, { useAnimatedStyle, type SharedValue } from 'react-native-reanimated';

import { AppText } from '@/components/AppText';
import { Icon } from '@/components/Icon';
import { IconTile } from '@/components/IconTile';
import { PressableScale } from '@/components/PressableScale';
import type { MaintenanceItem, Status } from '@/domain/types';
import { haptics } from '@/lib/haptics';
import { colors, radii, sizes, spacing, statusColors, typography } from '@/theme/tokens';

import { StatusPill } from './StatusPill';
import { maintenanceIcon, withAlpha } from './visuals';

type MaintenanceTileProps = {
  item: MaintenanceItem;
  status: Status;
  dueText: string;
  onDone: (id: string) => void;
  /** 0..1, driven by the bell: urgent tiles scale up and glow once. */
  pulse: SharedValue<number>;
};

const BUTTON_ICON = 18;
const PULSE_SCALE = 0.02;
const PULSE_RING = 2;
const PULSE_GLOW_ALPHA = 0.35;

/** One maintenance item: status, due text and, when urgent, the "Done" and "Find parts" actions. */
export function MaintenanceTile({ item, status, dueText, onDone, pulse }: MaintenanceTileProps) {
  const isUrgent = status !== 'ok';
  const name = item.label.toLowerCase();
  const { fg } = statusColors[status];

  const cardStyle = useAnimatedStyle(() => ({
    transform: [{ scale: isUrgent ? 1 + pulse.get() * PULSE_SCALE : 1 }],
  }));
  const glowStyle = useAnimatedStyle(() => ({ opacity: isUrgent ? pulse.get() : 0 }));

  return (
    <Animated.View style={[styles.card, cardStyle]}>
      <Animated.View
        pointerEvents="none"
        style={[
          styles.glow,
          {
            borderColor: fg,
            boxShadow: [{ offsetX: 0, offsetY: 0, blurRadius: spacing.md, color: withAlpha(fg, PULSE_GLOW_ALPHA) }],
          },
          glowStyle,
        ]}
      />
      <View style={styles.between}>
        <IconTile name={maintenanceIcon[item.type]} />
        <StatusPill status={status} />
      </View>
      <View style={styles.text}>
        <AppText variant="headline" numberOfLines={2}>
          {item.label}
        </AppText>
        <AppText variant="caption" color="textMuted">
          {dueText}
        </AppText>
      </View>
      {isUrgent && (
        <View style={styles.actions}>
          <View style={styles.grow}>
            <PressableScale
              style={styles.done}
              accessibilityRole="button"
              accessibilityLabel={`Mark ${name} as done`}
              onPress={() => onDone(item.id)}
            >
              <Icon name="check" size={BUTTON_ICON} color="onSolid" />
              <AppText variant="body" color="onSolid" style={styles.doneText}>
                Done
              </AppText>
            </PressableScale>
          </View>
          {item.needsParts && (
            <PressableScale
              style={styles.parts}
              accessibilityRole="button"
              accessibilityLabel={`Find parts: ${name}`}
              onPress={haptics.select}
            >
              <Icon name="cart" size={BUTTON_ICON} color="accentText" />
            </PressableScale>
          )}
        </View>
      )}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: colors.surface,
    borderRadius: radii.lg,
    padding: spacing.lg,
    gap: spacing.md,
  },
  glow: { position: 'absolute', top: 0, right: 0, bottom: 0, left: 0, borderRadius: radii.lg, borderWidth: PULSE_RING },
  between: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', gap: spacing.xs },
  text: { gap: spacing.xs / 2 },
  actions: { flexDirection: 'row', gap: spacing.sm },
  grow: { flex: 1 },
  done: {
    minHeight: sizes.touch,
    borderRadius: radii.pill,
    backgroundColor: colors.solid,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
  },
  doneText: { fontWeight: typography.headline.fontWeight },
  parts: {
    width: sizes.touch,
    height: sizes.touch,
    borderRadius: radii.pill,
    backgroundColor: colors.accentSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
