import { StyleSheet, Text, TouchableOpacity } from 'react-native';

import { colors, radius } from '../theme';

interface Props {
  label: string;
  testID: string;
  variant?: 'primary' | 'secondary';
  grow?: boolean;
  onPress: () => void;
}

export const ActionButton = (props: Props) => {
  const secondary = props.variant === 'secondary';

  return (
    <TouchableOpacity
      testID={props.testID}
      activeOpacity={0.8}
      style={[
        styles.button,
        secondary && styles.secondary,
        props.grow && styles.grow,
      ]}
      onPress={props.onPress}
    >
      <Text style={[styles.label, secondary && styles.secondaryLabel]}>
        {props.label}
      </Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    height: 56,
    paddingHorizontal: 24,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.md,
    backgroundColor: colors.accent,
  },

  grow: {
    flex: 1,
  },

  secondary: {
    backgroundColor: colors.fill,
  },

  label: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.onAccent,
  },

  secondaryLabel: {
    color: colors.text,
  },
});
