# Theme and UI

## Tokens (`src/theme/tokens.ts`)
- Semantic colors, not hue names: `bg`, `surface`, `surfaceAlt`, `text`, `textMuted`, `border`,
  `accent`, `onAccent`, `ok`, `warn`, `danger`. One set: light only.
- Spacing on a 4 pt grid: `xs 4, sm 8, md 12, lg 16, xl 24, xxl 32, xxxl 48`.
- Radii: `sm 8, md 12, lg 20, pill 999`.
- Typography as variants: `display, title, headline, body, label, caption` (size + lineHeight + weight).
- Motion: `motion.spring.*`, `motion.stagger`.
- Components use tokens only. A raw hex, `fontSize: 17` or `padding: 13` in a component = review error.
- Shape and example: [skills/theme-tokens](../skills/theme-tokens/README.md).

## Hierarchy
- One most important thing per screen: car health / most urgent deadline.
- Max 3 typography levels per card (e.g. headline / body / caption).
- Status color always paired with icon and text ("3 days overdue") — never color alone.
- Use `accent` sparingly: one primary CTA per view.
- Numbers (km, PLN, days): `fontVariant: ['tabular-nums']`; format with `Intl.NumberFormat`.
- Spacing: larger between sections (`xl`/`xxl`) than inside a card (`sm`/`md`).

## Light only
- The app is always light and ignores system dark mode (decision in `design/home/SPEC.md`). Never add a dark theme.
- `app.json`: `userInterfaceStyle: "light"`. `useTheme()` returns the single colour set; no `useColorScheme()`.
- Never a raw hex in a component; text contrast ≥ 4.5:1, statuses readable on `surface`.

## Safe area and touch
- `react-native-safe-area-context`: `useSafeAreaInsets()`; sheet bottom gets `paddingBottom: insets.bottom`.
- Touch targets ≥ 44×44 pt (Android 48 dp); enlarge small icons with `hitSlop`.
- Every pressable: `accessibilityRole` + `accessibilityLabel`.
- Visible pressed state (spring scale/opacity), not haptics alone.
- UI copy: short, concrete, no "Lorem ipsum"; respect system font scaling.
