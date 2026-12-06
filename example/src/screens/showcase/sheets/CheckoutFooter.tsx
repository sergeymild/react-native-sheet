import type { RefObject } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { FittedSheet, type FittedSheetRef } from 'react-native-sheet2';

import { CloseButton } from '../components/CloseButton';
import type { Favorite } from '../data';
import { colors, formatPrice, radius } from '../theme';

interface Props {
  sheetRef: RefObject<FittedSheetRef | null>;
}

export const CheckoutFooter = (props: Props) => {
  const insets = useSafeAreaInsets();

  return (
    <FittedSheet
      ref={props.sheetRef}
      params={{
        presentationStyle: 'footer',
        useInlinePresentation: true,
        backgroundColor: colors.surface,
        topLeftRightCornerRadius: 0,
      }}
    >
      {(favorite: Favorite | null) => (
        <View
          testID="showcase.footer.sheet"
          style={[styles.footer, { paddingBottom: insets.bottom + 16 }]}
        >
          <CloseButton
            testID="showcase.footer.close"
            onPress={() => props.sheetRef.current?.hide()}
          />
          <View style={styles.text}>
            <Text style={styles.title} numberOfLines={1}>
              {favorite?.title ?? 'Your order'}
            </Text>
            <Text style={styles.subtitle}>Pickup in 8 min</Text>
          </View>
          <TouchableOpacity
            testID="showcase.footer.checkout"
            activeOpacity={0.8}
            style={styles.checkout}
            onPress={() => props.sheetRef.current?.hide()}
          >
            <Text style={styles.checkoutLabel}>
              Checkout · {formatPrice(favorite?.total ?? 0)}
            </Text>
          </TouchableOpacity>
        </View>
      )}
    </FittedSheet>
  );
};

const styles = StyleSheet.create({
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 16,
    gap: 16,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: colors.border,
  },

  text: {
    flex: 1,
    gap: 2,
  },

  title: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
  },

  subtitle: {
    fontSize: 14,
    color: colors.muted,
  },

  checkout: {
    height: 48,
    paddingHorizontal: 24,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.md,
    backgroundColor: colors.accent,
  },

  checkoutLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.onAccent,
  },
});
