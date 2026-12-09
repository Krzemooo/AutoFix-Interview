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
  spring: { sheet: { damping: 18, stiffness: 180 }, press: { damping: 15, stiffness: 300 },
            chart: { damping: 14, stiffness: 120 } },
  stagger: 60,
} as const;
```
Spring values for `press` and `chart` are starting points — tune on device.

## `themes.ts`
```ts
type ColorTokens = { bg: string; surface: string; surfaceAlt: string; text: string; textMuted: string;
  border: string; accent: string; onAccent: string; ok: string; warn: string; danger: string };

export const themes = {
  light: { bg: '#F6F7F9', surface: '#FFFFFF', surfaceAlt: '#EEF1F5', text: '#0F172A', textMuted: '#5B6577',
    border: '#E2E6EC', accent: '#2563EB', onAccent: '#FFFFFF', ok: '#16A34A', warn: '#D97706', danger: '#DC2626' },
  dark: { bg: '#0B0F17', surface: '#141A24', surfaceAlt: '#1C2430', text: '#F1F5F9', textMuted: '#94A3B8',
    border: '#263042', accent: '#60A5FA', onAccent: '#0B0F17', ok: '#4ADE80', warn: '#FBBF24', danger: '#F87171' },
} satisfies Record<'light' | 'dark', ColorTokens>;
```
Colors are an example — verify contrast before use.

## `useTheme.ts`
```ts
export function useTheme() {
  const scheme = useColorScheme();
  const colors = themes[scheme === 'dark' ? 'dark' : 'light'];
  return { colors, spacing, radii, typography, motion };
}
```
