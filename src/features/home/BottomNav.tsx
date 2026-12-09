import { StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AppText } from '@/components/AppText';
import { Icon, type IconName } from '@/components/Icon';
import { PressableScale } from '@/components/PressableScale';
import { colors, radii, sizes, spacing, typography } from '@/theme/tokens';

type BottomNavProps = { onTipPress: () => void };

// Mockup .nav geometry: 80 pt centre column, 52x28 icon pill, 26 pt FAB glyph.
const TIP_COLUMN = spacing.xxxl + spacing.xxl;
const ICON_PILL_WIDTH = spacing.xxxl + spacing.xs;
const ICON_PILL_HEIGHT = spacing.xl + spacing.xs;
const FAB_ICON = 26;
const BAR_SHADOW_OFFSET = -6;
const FAB_GLOW_BLUR = 18;

/** Docked light tab bar; only the centred "Tip" action is live in v1, the tabs are visual. */
export function BottomNav({ onTipPress }: BottomNavProps) {
  const insets = useSafeAreaInsets();

  return (
    <View
      style={[styles.bar, { height: sizes.navHeight + insets.bottom, paddingBottom: insets.bottom }]}
      accessibilityRole="tablist"
    >
      <NavItem icon="home" label="Home" isActive />
      <NavItem icon="wrench" label="Service" />
      <View style={styles.tipColumn}>
        <PressableScale
          style={styles.tip}
          accessibilityRole="button"
          accessibilityLabel="Mechanic tip"
          onPress={onTipPress}
        >
          <View style={styles.fab}>
            <Icon name="bulb" size={FAB_ICON} color="onAccent" />
          </View>
          <AppText variant="micro" style={styles.tipLabel}>
            Tip
          </AppText>
        </PressableScale>
      </View>
      <NavItem icon="cart" label="Parts" />
      <NavItem icon="user" label="Garage" />
    </View>
  );
}

function NavItem({ icon, label, isActive = false }: { icon: IconName; label: string; isActive?: boolean }) {
  const tint = isActive ? 'text' : 'textMuted';
  return (
    <View
      style={styles.item}
      accessible
      accessibilityRole="tab"
      accessibilityLabel={label}
      accessibilityState={isActive ? { selected: true } : { disabled: true }}
    >
      <View style={[styles.iconPill, isActive && styles.iconPillActive]}>
        <Icon name={icon} color={tint} />
      </View>
      <AppText variant="micro" color={tint}>
        {label}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.sm,
    borderTopLeftRadius: radii.xl,
    borderTopRightRadius: radii.xl,
    backgroundColor: colors.surface,
    boxShadow: [{ offsetX: 0, offsetY: BAR_SHADOW_OFFSET, blurRadius: spacing.xl, color: colors.shadow }],
  },
  item: { flex: 1, minHeight: sizes.touch, alignItems: 'center', justifyContent: 'center', gap: spacing.xs / 2 },
  iconPill: {
    width: ICON_PILL_WIDTH,
    height: ICON_PILL_HEIGHT,
    borderRadius: radii.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconPillActive: { backgroundColor: colors.surfaceAlt },
  // Raised above the bar: the FAB overhangs the top edge by `xl`.
  tipColumn: { width: TIP_COLUMN, alignSelf: 'flex-start', alignItems: 'center', marginTop: -spacing.xl },
  tip: { alignItems: 'center', gap: spacing.xs / 2 },
  fab: {
    width: sizes.fab,
    height: sizes.fab,
    borderRadius: radii.pill,
    backgroundColor: colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: [{ offsetX: 0, offsetY: spacing.sm, blurRadius: FAB_GLOW_BLUR, color: colors.accentGlow }],
  },
  tipLabel: { fontWeight: typography.title.fontWeight },
});
