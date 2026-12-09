import { StyleSheet, useWindowDimensions, View } from 'react-native';
import Svg, { Defs, LinearGradient, Rect, Stop } from 'react-native-svg';

import { colors } from '@/theme/tokens';

// Mockup body background: bgTop → bgMid at 22% → bg at 38% of the screen height.
const MID_AT = 0.22;
const END_AT = 0.38;

/** Slate-to-light gradient behind the car and the status bar; scrolls with the content. */
export function HeroBackdrop() {
  const { width, height } = useWindowDimensions();
  const gradientHeight = height * END_AT;

  return (
    <View style={[styles.backdrop, { height: gradientHeight }]} pointerEvents="none">
      {/* Fills the iOS overscroll bounce above the content with the top colour instead of the page grey. */}
      <View style={[styles.overscroll, { height }]} />
      <Svg width={width} height={gradientHeight}>
        <Defs>
          <LinearGradient id="hero-backdrop" x1="0" y1="0" x2="0" y2="1">
            <Stop offset="0" stopColor={colors.bgTop} />
            <Stop offset={MID_AT / END_AT} stopColor={colors.bgMid} />
            <Stop offset="1" stopColor={colors.bg} />
          </LinearGradient>
        </Defs>
        <Rect width={width} height={gradientHeight} fill="url(#hero-backdrop)" />
      </Svg>
    </View>
  );
}

const styles = StyleSheet.create({
  backdrop: { position: 'absolute', top: 0, left: 0, right: 0 },
  overscroll: { position: 'absolute', bottom: '100%', left: 0, right: 0, backgroundColor: colors.bgTop },
});
