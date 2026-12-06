import { StyleSheet, Text, TouchableOpacity } from 'react-native';

import { colors } from '../theme';

interface Props {
  label: string;
  testID: string;
  selected?: boolean;
  onPress: () => void;
}

export const Chip = (props: Props) => (
  <TouchableOpacity
    testID={props.testID}
    activeOpacity={0.8}
    style={[styles.chip, props.selected && styles.selected]}
    onPress={props.onPress}
  >
    <Text style={[styles.label, props.selected && styles.selectedLabel]}>
      {props.label}
    </Text>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  chip: {
    height: 40,
    paddingHorizontal: 16,
    justifyContent: 'center',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },

  selected: {
    borderColor: colors.accent,
    backgroundColor: colors.accentSoft,
  },

  label: {
    fontSize: 15,
    fontWeight: '500',
    color: colors.text,
  },

  selectedLabel: {
    color: colors.accent,
  },
});
