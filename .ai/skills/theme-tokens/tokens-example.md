# theme-tokens — example

## `tokens.ts`
```ts
export const spacing = { xs: 4, sm: 8, md: 12, lg: 16, xl: 24, xxl: 32, xxxl: 48 } as const;
export const radii = { sm: 8, md: 12, lg: 20, pill: 999 } as const;

export const typography = {
  display: { fontSize: 34, lineHeight: 40, fontWeight: '700' },
  title: { fontSize: 22, lineHeight: 28, fontWeight: '700' },
  headline: { fontSize: 17, lineHeight: 22, fontWeight: '600' },
  body: { fontSize: 15, lineHeight: 21, fontWeight: '400' },
  label: { fontSize: 13, lineHeight: 18, fontWeight: '600' },
  caption: { fontSize: 12, lineHeight: 16, fontWeight: '400' },
} as const;

export const motion = {
  spring: { sheet: { damping: 32, stiffness: 256 }, press: { damping: 36, stiffness: 400 },
            chart: { damping: 22, stiffness: 140 }, pop: { damping: 26, stiffness: 220 } },
  stagger: 50, pressScale: 0.98, fadeDuration: 220, sheetDuration: 520,
} as const;
```
All springs are near critically damped (zeta ≥ 0.85): subtle, no bounce. Source of truth: `src/theme/tokens.ts`.

## `themes.ts`
```ts
type ColorTokens = { bg: string; surface: string; surfaceAlt: string; text: string; textMuted: string;
  border: string; accent: string; onAccent: string; ok: string; warn: string; danger: string };

export const colors = { bg: '#F2F3F5', surface: '#FFFFFF', surfaceAlt: '#ECEEF1', text: '#14161B', textMuted: '#5E6573',
  border: '#E3E6EA', accent: '#FF6A00', onAccent: '#14161B', ok: '#15803D', warn: '#A16207', danger: '#B91C1C',
} satisfies ColorTokens;
```
Values come from the accepted mockups in `design/home/`; copy the rest of their `:root` tokens too.

## `useTheme.ts`
```ts
export function useTheme() {
  return { colors, spacing, radii, typography, motion }; // light only, no useColorScheme
}
```
