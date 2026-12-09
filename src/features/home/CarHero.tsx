import { StyleSheet, View } from 'react-native';
import Animated from 'react-native-reanimated';
import Svg, { Defs, RadialGradient, Rect, Stop } from 'react-native-svg';

import { statusFor } from '@/domain/status';
import type { CarModelKey, MaintenanceItem, StatusContext } from '@/domain/types';
import { colors, sizes } from '@/theme/tokens';

import { carModelFor, hotspotFor } from './cars';
import { hotspotEntering } from './entering';
import { Hotspot } from './Hotspot';

type CarHeroProps = { modelKey: CarModelKey; items: readonly MaintenanceItem[]; ctx: StatusContext };

/** The car model with one hotspot per maintenance item; hotspots pop in after the car lands. */
export function CarHero({ modelKey, items, ctx }: CarHeroProps) {
  const model = carModelFor(modelKey);
  const { Artwork } = model;

  return (
    <View style={{ aspectRatio: model.aspectRatio }}>
      <GroundShadow />
      <View
        style={StyleSheet.absoluteFill}
        accessible={false}
        accessibilityElementsHidden
        importantForAccessibility="no-hide-descendants"
      >
        <Artwork />
      </View>
      {items.map((item, index) => {
        const { x, y } = hotspotFor(model, item.type);
        return (
          <Animated.View
            key={item.id}
            entering={hotspotEntering(index)}
            style={[styles.spot, { left: `${x * 100}%`, top: `${y * 100}%` }]}
          >
            <Hotspot label={item.label} type={item.type} status={statusFor(item, ctx)} />
          </Animated.View>
        );
      })}
    </View>
  );
}

/** Soft elliptical shadow under the wheels (mockup `.car::before`). */
function GroundShadow() {
  return (
    <View style={styles.shadow} pointerEvents="none">
      <Svg width="100%" height="100%">
        <Defs>
          <RadialGradient id="car-ground-shadow" cx="50%" cy="50%" rx="50%" ry="50%">
            <Stop offset="0" stopColor={colors.carShadow} />
            <Stop offset="1" stopColor={colors.carShadow} stopOpacity={0} />
          </RadialGradient>
        </Defs>
        <Rect width="100%" height="100%" fill="url(#car-ground-shadow)" />
      </Svg>
    </View>
  );
}

const styles = StyleSheet.create({
  shadow: { position: 'absolute', left: '3%', right: '1%', bottom: '-7%', height: '20%' },
  // The 44 pt touch box is centred on the model's point.
  spot: {
    position: 'absolute',
    width: sizes.touch,
    height: sizes.touch,
    marginLeft: -sizes.touch / 2,
    marginTop: -sizes.touch / 2,
  },
});
