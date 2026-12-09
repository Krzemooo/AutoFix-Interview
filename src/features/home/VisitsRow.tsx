import { ScrollView, StyleSheet, useWindowDimensions, View } from 'react-native';
import Animated from 'react-native-reanimated';

import { AppText } from '@/components/AppText';
import { IconTile } from '@/components/IconTile';
import { formatVisitDate } from '@/domain/format';
import type { Visit } from '@/domain/types';
import { colors, radii, spacing } from '@/theme/tokens';

import { contentEntering } from './entering';
import { visitIcon } from './visuals';

type VisitsRowProps = {
  /** Already filtered to upcoming and sorted soonest first. */
  visits: readonly Visit[];
  /** Position in the screen's entrance stagger. */
  enterIndex: number;
};

/** Share of the row a card takes, so the next card peeks in from the right edge. */
const CARD_SHARE = 0.8;

/** Upcoming workshop visits, soonest first; the next one is accent-tinted. Hidden when there are none. */
export function VisitsRow({ visits, enterIndex }: VisitsRowProps) {
  const { width } = useWindowDimensions();
  if (visits.length === 0) return null;

  // The row bleeds past the right screen edge (mockup: margin-right -lg), the card is 80% of that row.
  const cardWidth = Math.round((width - spacing.lg) * CARD_SHARE);

  return (
    <Animated.View entering={contentEntering(enterIndex)} style={styles.section}>
      <AppText variant="label" accessibilityRole="header" style={styles.title}>
        Scheduled visits
      </AppText>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        snapToInterval={cardWidth + spacing.md}
        decelerationRate="fast"
        contentContainerStyle={styles.row}
      >
        {visits.map((visit, index) => (
          <VisitCard key={visit.id} visit={visit} isNext={index === 0} width={cardWidth} />
        ))}
      </ScrollView>
    </Animated.View>
  );
}

function VisitCard({ visit, isNext, width }: { visit: Visit; isNext: boolean; width: number }) {
  return (
    <View style={[styles.card, { width }, isNext && styles.cardNext]} accessible>
      <IconTile
        name={visitIcon(visit.type, isNext)}
        background={isNext ? 'accent' : 'surfaceAlt'}
        color={isNext ? 'onAccent' : 'text'}
      />
      <View style={styles.text}>
        <AppText variant="headline" numberOfLines={1}>
          {visit.scope}
        </AppText>
        <AppText variant="caption" color={isNext ? 'accentText' : 'textMuted'} numberOfLines={1}>
          {`${formatVisitDate(visit.date)} · ${visit.workshop}`}
        </AppText>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  section: { gap: spacing.sm },
  title: { paddingHorizontal: spacing.lg },
  row: { paddingHorizontal: spacing.lg, gap: spacing.md },
  card: {
    backgroundColor: colors.surface,
    borderRadius: radii.lg,
    padding: spacing.lg,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  cardNext: { backgroundColor: colors.accentSoft },
  text: { flex: 1, gap: spacing.xs / 2, minWidth: 0 },
});
