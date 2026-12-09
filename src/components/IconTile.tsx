import { StyleSheet, View } from 'react-native';

import { colors, radii, sizes, type ColorToken } from '@/theme/tokens';

import { Icon, type IconName } from './Icon';

type IconTileProps = { name: IconName; background?: ColorToken; color?: ColorToken };

/** Rounded square with a centred icon: the leading visual of cards and list rows. Decorative. */
export function IconTile({ name, background = 'surfaceAlt', color = 'text' }: IconTileProps) {
  return (
    <View style={[styles.tile, { backgroundColor: colors[background] }]}>
      <Icon name={name} color={color} />
    </View>
  );
}

const styles = StyleSheet.create({
  tile: {
    width: sizes.tile,
    height: sizes.tile,
    borderRadius: radii.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
