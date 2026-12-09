import { StyleSheet, Text, type TextProps } from 'react-native';

import { colors, typography, type ColorToken, type TypographyVariant } from '@/theme/tokens';

type AppTextProps = TextProps & { variant?: TypographyVariant; color?: ColorToken };

/** The only place that reads `typography`. Numbers use tabular figures. */
export function AppText({ variant = 'body', color = 'text', style, ...rest }: AppTextProps) {
  return <Text {...rest} style={[styles.base, typography[variant], { color: colors[color] }, style]} />;
}

const styles = StyleSheet.create({ base: { fontVariant: ['tabular-nums'] } });
