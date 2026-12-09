import type { ReactElement } from 'react';
import { StyleSheet, View } from 'react-native';
import Svg, { Circle, G, Path, Rect, Text as SvgText } from 'react-native-svg';

import type { TipImageKey } from '@/domain/types';
import { colors, radii, typography } from '@/theme/tokens';

type TipIllustrationProps = { image: TipImageKey };

// Flat art drawn in the 358x120 viewBox of design/home/mockup-drawer.html (.art svg).
const VIEW_WIDTH = 358;
const VIEW_HEIGHT = 120;

const solid = { fill: colors.solid } as const;
const stroke = (color: string, width: number) =>
  ({ fill: 'none', stroke: color, strokeWidth: width, strokeLinecap: 'round', strokeLinejoin: 'round' }) as const;
const artText = {
  fill: colors.text,
  fontSize: typography.label.fontSize,
  fontWeight: '700',
  textAnchor: 'middle',
} as const;

// Ported 1:1 from the accepted drawer mockup.
const tirePressure = (
  <G>
    <Circle cx={104} cy={60} r={44} {...solid} />
    <Circle cx={104} cy={60} r={37} {...stroke(colors.textMuted, 3)} strokeLinecap="butt" strokeDasharray="5 7" />
    <Circle cx={104} cy={60} r={26} fill={colors.surface} />
    <Path d="M104 60V38M104 60l21-7M104 60l13 18M104 60l-13 18M104 60l-21-7" {...stroke(colors.handle, 6)} />
    <Circle cx={104} cy={60} r={7} fill={colors.handle} />
    <Path d="M146 74c30 14 50 12 72-6" {...stroke(colors.solid, 5)} />
    <Circle cx={252} cy={58} r={36} fill={colors.surface} stroke={colors.solid} strokeWidth={5} />
    <Path d="M228 58h6M270 58h6M252 34v6M235 41l4 4M269 41l-4 4" {...stroke(colors.textMuted, 2.5)} />
    <Path d="M231 70a24 24 0 0 1 9-33" {...stroke(colors.accent, 7)} />
    <Path d="M252 58l-13-13" {...stroke(colors.solid, 4)} />
    <Circle cx={252} cy={58} r={4} {...solid} />
    <SvgText x={252} y={80} {...artText}>2.2 bar</SvgText>
  </G>
);

const rainDrop = (x: number, y: number) => `M${x} ${y}c-3 5-5 8-5 10.5a5 5 0 0 0 10 0c0-2.5-2-5.5-5-10.5z`;

const wipers = (
  <G>
    <Path d="M84 96L118 22H240L274 96Z" {...solid} stroke={colors.solid} strokeWidth={6} strokeLinejoin="round" />
    <Path d="M117 96A62 62 0 0 1 241 96H193A14 14 0 0 0 165 96Z" fill={colors.surface} />
    <Path d={[rainDrop(128, 30), rainDrop(232, 24), rainDrop(250, 64), rainDrop(104, 78)].join('')} fill={colors.handle} />
    <Path d="M179 96L159 61" {...stroke(colors.solid, 5)} />
    <Path d="M167 75L148 42" {...stroke(colors.accent, 7)} />
    <Circle cx={179} cy={96} r={6} fill={colors.handle} stroke={colors.solid} strokeWidth={3} />
  </G>
);

const battery = (
  <G>
    <Path d="M70 40v36M54 49l32 18M54 67l32-18" {...stroke(colors.textMuted, 3)} />
    <Rect x={132} y={24} width={20} height={14} rx={3} fill={colors.handle} />
    <Rect x={206} y={24} width={20} height={14} rx={3} fill={colors.handle} />
    <Rect x={110} y={34} width={138} height={66} rx={10} {...solid} />
    <Rect x={124} y={50} width={110} height={36} rx={8} fill={colors.surface} />
    <Path d="M136 68h14M143 61v14" {...stroke(colors.accent, 4)} />
    <Path d="M208 68h14" {...stroke(colors.solid, 4)} />
    <SvgText x={179} y={73} {...artText}>12.6 V</SvgText>
    <Path d="M288 26l-16 32h12l-6 30 20-38h-12l8-24z" fill={colors.accent} stroke={colors.accent} strokeWidth={2} strokeLinejoin="round" />
  </G>
);

const oil = (
  <G>
    <Path d="M96 62c-22 0-22 28 0 28" {...stroke(colors.solid, 6)} />
    <Path d="M188 64L258 36" {...stroke(colors.solid, 8)} />
    <Rect x={126} y={40} width={30} height={14} rx={4} {...solid} />
    <Rect x={96} y={52} width={100} height={44} rx={8} {...solid} />
    <Rect x={112} y={62} width={66} height={24} rx={6} fill={colors.surface} />
    <SvgText x={145} y={79} {...artText}>5W-30</SvgText>
    <Path d="M262 50c-4 7-7 11-7 14.5a7 7 0 0 0 14 0c0-3.5-3-7.5-7-14.5z" fill={colors.accent} />
  </G>
);

const ART = {
  'tire-pressure': { label: 'Illustration: tire with a pressure gauge', drawing: tirePressure },
  wipers: { label: 'Illustration: windscreen with a wiper blade in the rain', drawing: wipers },
  battery: { label: 'Illustration: car battery in the cold', drawing: battery },
  oil: { label: 'Illustration: engine oil can with a drop of oil', drawing: oil },
} as const satisfies Record<TipImageKey, { label: string; drawing: ReactElement }>;

/** One flat illustration per tip image key, on the accent-soft card. */
export function TipIllustration({ image }: TipIllustrationProps) {
  const { label, drawing } = ART[image];
  return (
    <View style={styles.art} accessible accessibilityRole="image" accessibilityLabel={label}>
      <Svg width="100%" height="100%" viewBox={`0 0 ${VIEW_WIDTH} ${VIEW_HEIGHT}`}>
        <Path d="M24 104h310" {...stroke(colors.accent, 3)} opacity={0.4} />
        {drawing}
      </Svg>
    </View>
  );
}

const styles = StyleSheet.create({
  art: {
    aspectRatio: VIEW_WIDTH / VIEW_HEIGHT,
    borderRadius: radii.lg,
    backgroundColor: colors.accentSoft,
    overflow: 'hidden',
  },
});
