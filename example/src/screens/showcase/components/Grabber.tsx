import { StyleSheet, View } from 'react-native';

import { colors } from '../theme';

export const Grabber = () => <View style={styles.grabber} />;

const styles = StyleSheet.create({
  grabber: {
    alignSelf: 'center',
    width: 40,
    height: 5,
    marginTop: 8,
    marginBottom: 16,
    borderRadius: 3,
    backgroundColor: colors.border,
  },
});
