import { StyleSheet, Text, TouchableOpacity } from 'react-native';

import { colors } from '../theme';

interface Props {
  testID: string;
  onPress: () => void;
}

export const CloseButton = (props: Props) => (
  <TouchableOpacity
    testID={props.testID}
    accessibilityLabel="Close"
    hitSlop={8}
    style={styles.button}
    onPress={props.onPress}
  >
    <Text style={styles.icon}>✕</Text>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  button: {
    width: 32,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 16,
    backgroundColor: colors.fill,
  },

  icon: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.muted,
  },
});
