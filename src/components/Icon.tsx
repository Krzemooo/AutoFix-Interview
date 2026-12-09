import Svg, { Circle, Path, Rect } from 'react-native-svg';

import { colors, type ColorToken } from '@/theme/tokens';

// Stroke icons copied 1:1 from the accepted mockups (24x24 viewBox).
const glyphs = {
  alert: <Path d="M12 5v9M12 19h.01" />,
  bell: (
    <>
      <Path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
      <Path d="M13.73 21a2 2 0 0 1-3.46 0" />
    </>
  ),
  bulb: (
    <>
      <Path d="M9 18h6M10 22h4" />
      <Path d="M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.2 1 2V18h6v-1.3c0-.8.4-1.5 1-2A7 7 0 0 0 12 2z" />
    </>
  ),
  calendar: (
    <>
      <Rect x={3} y={4} width={18} height={18} rx={2} />
      <Path d="M16 2v4M8 2v4M3 10h18" />
    </>
  ),
  cart: (
    <>
      <Circle cx={9} cy={21} r={1} />
      <Circle cx={20} cy={21} r={1} />
      <Path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
    </>
  ),
  check: <Path d="M20 6L9 17l-5-5" />,
  clock: (
    <>
      <Circle cx={12} cy={12} r={10} />
      <Path d="M12 6v6l4 2" />
    </>
  ),
  disc: (
    <>
      <Circle cx={12} cy={12} r={9} />
      <Circle cx={12} cy={12} r={3} />
      <Path d="M12 6.5v.01M12 17.5v.01M6.5 12h.01M17.5 12h.01" />
    </>
  ),
  drop: <Path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" />,
  home: (
    <>
      <Path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
      <Path d="M9 22V12h6v10" />
    </>
  ),
  next: (
    <>
      <Path d="M23 4v6h-6" />
      <Path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10" />
    </>
  ),
  shield: <Path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />,
  tire: (
    <>
      <Circle cx={12} cy={12} r={9} />
      <Circle cx={12} cy={12} r={4} />
      <Path d="M12 3v5M12 16v5M3 12h5M16 12h5" />
    </>
  ),
  user: (
    <>
      <Path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
      <Circle cx={12} cy={7} r={4} />
    </>
  ),
  wrench: (
    <Path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94z" />
  ),
  x: <Path d="M18 6L6 18M6 6l12 12" />,
} as const;

export type IconName = keyof typeof glyphs;

type IconProps = { name: IconName; size?: number; color?: ColorToken | string; strokeWidth?: number };

/** Decorative by default; give the parent pressable the accessibility label. */
export function Icon({ name, size = 22, color = 'text', strokeWidth = 2 }: IconProps) {
  const stroke = color in colors ? colors[color as ColorToken] : color;
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round">
      {glyphs[name]}
    </Svg>
  );
}
