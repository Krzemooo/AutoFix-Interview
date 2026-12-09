import { StatusBar } from 'expo-status-bar';
import { useRef, useState } from 'react';
import { StyleSheet, View, type LayoutChangeEvent } from 'react-native';
import Animated, {
  ReduceMotion,
  useAnimatedRef,
  useSharedValue,
  withDelay,
  withSequence,
  withSpring,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { maintenance, vehicle, visits } from '@/data';
import { attentionItems, sortByUrgency, upcomingVisits } from '@/domain/selectors';
import { completeItem } from '@/domain/status';
import type { MaintenanceItem, StatusContext } from '@/domain/types';
import { TipSheet, type TipSheetHandle } from '@/features/insights/TipSheet';
import { haptics } from '@/lib/haptics';
import { colors, motion, sizes, spacing } from '@/theme/tokens';

import { BottomNav } from './BottomNav';
import { CarHero } from './CarHero';
import { contentEntering } from './entering';
import { HeroBackdrop } from './HeroBackdrop';
import { MaintenanceSection } from './MaintenanceSection';
import { VehicleCard } from './VehicleCard';
import { VisitsRow } from './VisitsRow';

/** Lets the bell's scroll settle before the urgent tiles pulse. */
const SCROLL_SETTLE_MS = 350;

const pulseSpring = { ...motion.spring.pop, reduceMotion: ReduceMotion.System };

/** Home "My car": car + hotspots, vehicle box, scheduled visits, maintenance tiles, docked nav with the tip drawer. */
export function HomeScreen() {
  const insets = useSafeAreaInsets();
  const [today] = useState(() => new Date());
  const [items, setItems] = useState<readonly MaintenanceItem[]>(maintenance);
  const ctx: StatusContext = { today, mileageKm: vehicle.mileageKm };

  const tipRef = useRef<TipSheetHandle>(null);
  const scrollRef = useAnimatedRef<Animated.ScrollView>();
  // Content-relative offsets of the lower block and of the Maintenance section inside it.
  const offsets = useRef({ content: 0, maintenance: 0 });
  const pulse = useSharedValue(0);

  const handleDone = (id: string) => {
    haptics.success();
    setItems((current) => current.map((item) => (item.id === id ? completeItem(item, ctx) : item)));
  };

  const handleBellPress = () => {
    haptics.select();
    const y = offsets.current.content + offsets.current.maintenance - insets.top - spacing.lg;
    scrollRef.current?.scrollTo({ y: Math.max(0, y), animated: true });
    pulse.set(withDelay(SCROLL_SETTLE_MS, withSequence(withSpring(1, pulseSpring), withSpring(0, pulseSpring))));
  };

  const upcoming = upcomingVisits(visits, today);

  return (
    <View style={styles.screen}>
      <StatusBar style="light" />
      <Animated.ScrollView
        ref={scrollRef}
        style={styles.screen}
        contentContainerStyle={{
          paddingBottom: sizes.navHeight + insets.bottom + spacing.xl + spacing.lg,
        }}
        showsVerticalScrollIndicator={false}
      >
        <HeroBackdrop />
        <View style={[styles.header, { paddingTop: insets.top + spacing.xs }]}>
          <Animated.View entering={contentEntering(0)}>
            <CarHero modelKey={vehicle.modelKey} items={items} ctx={ctx} />
          </Animated.View>
          <Animated.View entering={contentEntering(1)}>
            <VehicleCard
              vehicle={vehicle}
              attentionCount={attentionItems(items, ctx).length}
              onBellPress={handleBellPress}
            />
          </Animated.View>
        </View>
        <View
          style={styles.content}
          onLayout={(event: LayoutChangeEvent) => {
            offsets.current.content = event.nativeEvent.layout.y;
          }}
        >
          <VisitsRow visits={upcoming} enterIndex={2} />
          <MaintenanceSection
            items={sortByUrgency(items, ctx)}
            ctx={ctx}
            onDone={handleDone}
            pulse={pulse}
            enterIndex={3}
            onLayout={(event) => {
              offsets.current.maintenance = event.nativeEvent.layout.y;
            }}
          />
        </View>
      </Animated.ScrollView>
      <BottomNav onTipPress={() => tipRef.current?.open()} />
      <TipSheet ref={tipRef} />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  header: { paddingHorizontal: spacing.lg, gap: spacing.lg },
  // Mockup: section title → sm → body, then md before the next title.
  content: { paddingTop: spacing.lg, gap: spacing.md + spacing.sm },
});
