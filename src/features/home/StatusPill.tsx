import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/AppText';
import { Icon } from '@/components/Icon';
import { statusLabel } from '@/domain/format';
import type { Status } from '@/domain/types';
import { radii, spacing, statusColors, typography } from '@/theme/tokens';

import { STATUS_GLYPH_STROKE, statusIcon } from './visuals';

const PILL_ICON = 13;

/** Status as colour + icon + text ("Overdue", "Due soon", "OK"). */
export function StatusPill({ status }: { status: Status }) {
  const { fg, soft } = statusColors[status];
  return (
    <View style={[styles.pill, { backgroundColor: soft }]}>
      <Icon name={statusIcon[status]} size={PILL_ICON} color={fg} strokeWidth={STATUS_GLYPH_STROKE} />
      <AppText variant="caption" numberOfLines={1} style={[styles.text, { color: fg }]}>
        {statusLabel(status)}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.sm,
    borderRadius: radii.pill,
  },
  text: { fontWeight: typography.title.fontWeight },
});
