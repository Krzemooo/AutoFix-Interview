import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/AppText';
import { Icon } from '@/components/Icon';
import { PressableScale } from '@/components/PressableScale';
import { formatKm } from '@/domain/format';
import type { Vehicle } from '@/domain/types';
import { colors, radii, sizes, spacing, typography } from '@/theme/tokens';

type VehicleCardProps = { vehicle: Vehicle; attentionCount: number; onBellPress: () => void };

const BADGE = spacing.lg + spacing.xs;
const BADGE_RING = 2;

function bellLabel(count: number): string {
  if (count === 0) return 'No items need attention';
  return count === 1 ? '1 item needs attention' : `${count} items need attention`;
}

/** Make, model, the attention bell and the key facts of the car. */
export function VehicleCard({ vehicle, attentionCount, onBellPress }: VehicleCardProps) {
  return (
    <View style={styles.card}>
      <View style={styles.top}>
        <View style={styles.head}>
          <AppText variant="caption" color="textMuted">
            {vehicle.make}
          </AppText>
          <AppText variant="title" accessibilityRole="header" numberOfLines={1}>
            {vehicle.model}
          </AppText>
        </View>
        <PressableScale
          style={styles.bell}
          accessibilityRole="button"
          accessibilityLabel={bellLabel(attentionCount)}
          accessibilityHint="Shows the maintenance list"
          onPress={onBellPress}
        >
          <Icon name="bell" />
          {attentionCount > 0 && (
            <View style={styles.badge}>
              <AppText variant="caption" color="surface" style={styles.badgeText}>
                {attentionCount}
              </AppText>
            </View>
          )}
        </PressableScale>
      </View>
      <View style={styles.stats}>
        <Stat label="Year" value={String(vehicle.year)} />
        <Stat label="Plate" value={vehicle.plate} />
        <Stat label="Mileage" value={formatKm(vehicle.mileageKm)} />
      </View>
    </View>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.stat} accessible accessibilityLabel={`${label}: ${value}`}>
      <AppText variant="caption" color="textMuted">
        {label}
      </AppText>
      <AppText variant="headline" numberOfLines={1}>
        {value}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: colors.surface, borderRadius: radii.lg, padding: spacing.lg, gap: spacing.md },
  top: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', gap: spacing.md },
  head: { flex: 1, gap: spacing.xs / 2 },
  bell: {
    width: sizes.touch,
    height: sizes.touch,
    borderRadius: radii.pill,
    backgroundColor: colors.surfaceAlt,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badge: {
    position: 'absolute',
    top: -spacing.xs,
    right: -spacing.xs,
    minWidth: BADGE,
    height: BADGE,
    paddingHorizontal: spacing.xs,
    borderRadius: radii.pill,
    backgroundColor: colors.danger,
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: [{ offsetX: 0, offsetY: 0, spreadDistance: BADGE_RING, color: colors.surface }],
  },
  badgeText: { fontWeight: typography.title.fontWeight },
  stats: { flexDirection: 'row', justifyContent: 'space-between', gap: spacing.md },
  stat: { gap: spacing.xs / 2, flexShrink: 1 },
});
