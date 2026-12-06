import { StyleSheet, Text, View } from 'react-native';

import { radius } from '../theme';

interface Props {
  emoji: string;
  tint: string;
  size: number;
}

export const EmojiTile = (props: Props) => (
  <View
    style={[
      styles.tile,
      {
        width: props.size,
        height: props.size,
        backgroundColor: props.tint,
      },
    ]}
  >
    <Text style={{ fontSize: props.size * 0.5 }}>{props.emoji}</Text>
  </View>
);

const styles = StyleSheet.create({
  tile: {
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.md,
  },
});
