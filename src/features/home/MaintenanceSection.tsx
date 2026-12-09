import { StyleSheet, useWindowDimensions, View, type LayoutChangeEvent } from 'react-native';
import Animated, { type SharedValue } from 'react-native-reanimated';

import { AppText } from '@/components/AppText';
import { formatDueText } from '@/domain/format';
import { statusFor } from '@/domain/status';
import type { MaintenanceItem, StatusContext } from '@/domain/types';
import { spacing } from '@/theme/tokens';

import { contentEntering, tileReorder } from './entering';
import { MaintenanceTile } from './MaintenanceTile';

type MaintenanceSectionProps = {
  /** Already sorted by urgency. */
  items: readonly MaintenanceItem[];
  ctx: StatusContext;
  onDone: (id: string) => void;
  pulse: SharedValue<number>;
  /** Index of the section in the screen's entrance stagger; tiles continue after it. */
  enterIndex: number;
  onLayout: (event: LayoutChangeEvent) => void;
};

const COLUMNS = 2;

/** "Maintenance": two-column tiles that slide to their new place when an item is completed. */
export function MaintenanceSection({ items, ctx, onDone, pulse, enterIndex, onLayout }: MaintenanceSectionProps) {
  const { width } = useWindowDimensions();
  const tileWidth = (width - spacing.lg * 2 - spacing.md * (COLUMNS - 1)) / COLUMNS;

  return (
    <View style={styles.section} onLayout={onLayout}>
      <Animated.View entering={contentEntering(enterIndex)}>
        <AppText variant="label" accessibilityRole="header">
          Maintenance
        </AppText>
      </Animated.View>
      <View style={styles.grid}>
        {items.map((item, index) => (
          <Animated.View
            key={item.id}
            entering={contentEntering(enterIndex + 1 + index)}
            layout={tileReorder}
            style={{ width: tileWidth }}
          >
            <MaintenanceTile
              item={item}
              status={statusFor(item, ctx)}
              dueText={formatDueText(item, ctx)}
              onDone={onDone}
              pulse={pulse}
            />
          </Animated.View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  section: { paddingHorizontal: spacing.lg, gap: spacing.sm },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.md },
});
