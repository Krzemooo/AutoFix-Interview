// Values mirror the accepted mockups in design/home/ (CSS variables → camelCase). Light only.
import type { TextStyle } from 'react-native';

export const colors = {
  bg: '#F2F3F5',
  bgTop: '#56657A',
  bgMid: '#A9B4C1',
  surface: '#FFFFFF',
  surfaceAlt: '#ECEEF1',
  text: '#14161B',
  textMuted: '#5E6573',
  border: '#E3E6EA',
  accent: '#FF6A00',
  onAccent: '#14161B',
  accentSoft: '#FFEBD9',
  accentText: '#B54A00',
  accentGlow: 'rgba(255,106,0,0.35)',
  solid: '#14161B',
  onSolid: '#FFFFFF',
  shadow: 'rgba(20,22,27,0.08)',
  backdrop: 'rgba(20,22,27,0.55)',
  handle: '#C9CED6',
  ok: '#15803D',
  okSoft: '#DCF5E3',
  warn: '#A16207',
  warnSoft: '#FEF3C7',
  danger: '#B91C1C',
  dangerSoft: '#FEE2E2',
  chartBar: '#9AA3B0',
  chartAxis: '#C9CED6',
  carBase: '#EEF1F4',
  carSide: '#DCE1E7',
  carTop: '#FAFBFC',
  carGlass: '#2B3340',
  carDark: '#1B1F27',
  carTire: '#14161B',
  carRim: '#3A3F49',
  carTrim: '#C9CED6',
  carLine: '#AEB4BF',
  carLight: '#FFD9A0',
  carShadow: 'rgba(20,22,27,0.45)',
} as const;

export const spacing = { xs: 4, sm: 8, md: 12, lg: 16, xl: 24, xxl: 32, xxxl: 48 } as const;

export const radii = { sm: 8, md: 12, lg: 20, xl: 32, pill: 999 } as const;

export const sizes = { touch: 44, navHeight: 64, fab: 60, tile: 44, button: 48 } as const;

export const typography = {
  title: { fontSize: 22, lineHeight: 28, fontWeight: '700' },
  headline: { fontSize: 17, lineHeight: 22, fontWeight: '600' },
  body: { fontSize: 15, lineHeight: 21, fontWeight: '400' },
  label: { fontSize: 13, lineHeight: 18, fontWeight: '600' },
  caption: { fontSize: 12, lineHeight: 16, fontWeight: '400' },
  micro: { fontSize: 11, lineHeight: 14, fontWeight: '600' },
} as const satisfies Record<string, TextStyle>;

export type TypographyVariant = keyof typeof typography;
export type ColorToken = keyof typeof colors;

/**
 * Motion is subtle: every spring is (near) critically damped, damping ratio
 * zeta = damping / (2 * sqrt(stiffness)) >= 0.85, so nothing visibly bounces or overshoots.
 */
export const motion = {
  spring: {
    sheet: { damping: 32, stiffness: 256 }, // zeta 1.0: content entrance and tile reordering, no overshoot
    press: { damping: 36, stiffness: 400 }, // zeta 0.9
    chart: { damping: 22, stiffness: 140 }, // zeta 0.93
    pop: { damping: 26, stiffness: 220 }, // zeta 0.88
  },
  stagger: 50,
  maxStaggered: 6,
  /** Scale while a pressable is held. */
  pressScale: 0.98,
  /** Opacity-only fades (drawer content, tip swap), in ms. */
  fadeDuration: 220,
  /** Drawer open/close: eased timing (out-cubic), no spring, so there is no jump at the end. */
  sheetDuration: 520,
} as const;

/** Status → foreground / soft background colour pair. Status is never shown by colour alone. */
export const statusColors = {
  ok: { fg: colors.ok, soft: colors.okSoft },
  soon: { fg: colors.warn, soft: colors.warnSoft },
  overdue: { fg: colors.danger, soft: colors.dangerSoft },
} as const;
