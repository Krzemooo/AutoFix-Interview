import { colors, motion, radii, sizes, spacing, statusColors, typography } from './tokens';

const theme = { colors, spacing, radii, sizes, typography, motion, statusColors } as const;

export type Theme = typeof theme;

/** Light only: the app ignores the system colour scheme (design/home/SPEC.md). */
export function useTheme(): Theme {
  return theme;
}
