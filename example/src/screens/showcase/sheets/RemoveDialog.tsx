import type { RefObject } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { FittedSheet, type FittedSheetRef } from 'react-native-sheet2';

import { ActionButton } from '../components/ActionButton';
import type { Favorite } from '../data';
import { colors, radius } from '../theme';

interface Props {
  sheetRef: RefObject<FittedSheetRef | null>;
  onRemove: (favorite: Favorite) => void;
}

export const RemoveDialog = (props: Props) => (
  <FittedSheet
    ref={props.sheetRef}
    params={{
      presentationStyle: 'center',
      centerAnimation: 'fade',
      backgroundColor: 'transparent',
      maxPortraitWidth: 340,
      maxLandscapeWidth: 340,
    }}
    rootViewStyle={styles.root}
  >
    {(favorite: Favorite | null) => (
      <View testID="showcase.dialog.sheet" style={styles.dialog}>
        <View style={styles.icon}>
          <Text style={styles.iconText}>🗑️</Text>
        </View>
        <View style={styles.text}>
          <Text style={styles.title}>Remove from favourites?</Text>
          <Text style={styles.message}>
            “{favorite?.title}” will no longer show up on your home screen.
          </Text>
        </View>
        <View style={styles.buttons}>
          <ActionButton
            testID="showcase.dialog.cancel"
            label="Cancel"
            variant="secondary"
            grow
            onPress={() => props.sheetRef.current?.hide()}
          />
          <ActionButton
            testID="showcase.dialog.confirm"
            label="Remove"
            grow
            onPress={() => {
              if (favorite) props.onRemove(favorite);
              props.sheetRef.current?.hide();
            }}
          />
        </View>
      </View>
    )}
  </FittedSheet>
);

const styles = StyleSheet.create({
  root: {
    borderRadius: radius.lg,
    overflow: 'hidden',
  },

  dialog: {
    padding: 24,
    borderRadius: radius.lg,
    backgroundColor: colors.surface,
    alignItems: 'stretch',
    gap: 24,
  },

  icon: {
    alignSelf: 'center',
    width: 64,
    height: 64,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 32,
    backgroundColor: colors.accentSoft,
  },

  iconText: {
    fontSize: 28,
  },

  text: {
    alignItems: 'center',
    gap: 8,
  },

  title: {
    fontSize: 20,
    fontWeight: '700',
    textAlign: 'center',
    color: colors.text,
  },

  message: {
    fontSize: 15,
    lineHeight: 21,
    textAlign: 'center',
    color: colors.muted,
  },

  buttons: {
    flexDirection: 'row',
    gap: 8,
  },
});
