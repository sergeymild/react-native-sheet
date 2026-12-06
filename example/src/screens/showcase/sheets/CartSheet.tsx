import type { RefObject } from 'react';
import {
  FlatList,
  type ListRenderItem,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { FittedSheet, type FittedSheetRef } from 'react-native-sheet2';

import { ActionButton } from '../components/ActionButton';
import { CloseButton } from '../components/CloseButton';
import { EmojiTile } from '../components/EmojiTile';
import { Grabber } from '../components/Grabber';
import { cart, cartCount, cartTotal, type CartLine } from '../data';
import { colors, formatPrice, radius } from '../theme';

const keyExtractor = (line: CartLine) => line.id;

const renderItem: ListRenderItem<CartLine> = (info) => (
  <View style={styles.row}>
    <EmojiTile emoji={info.item.emoji} tint={info.item.tint} size={48} />
    <View style={styles.rowText}>
      <Text style={styles.rowName}>{info.item.name}</Text>
      <Text style={styles.rowDetails}>{info.item.details}</Text>
    </View>
    <View style={styles.rowPrice}>
      <Text style={styles.rowTotal}>
        {formatPrice(info.item.price * info.item.quantity)}
      </Text>
      <Text style={styles.rowQuantity}>× {info.item.quantity}</Text>
    </View>
  </View>
);

const Separator = () => <View style={styles.separator} />;

interface Props {
  sheetRef: RefObject<FittedSheetRef | null>;
}

export const CartSheet = (props: Props) => {
  const insets = useSafeAreaInsets();
  const dimensions = useWindowDimensions();

  return (
    <FittedSheet
      ref={props.sheetRef}
      params={{
        backgroundColor: colors.surface,
        topLeftRightCornerRadius: radius.lg,
        maxHeight: dimensions.height * 0.8,
        maxPortraitWidth: 560,
        maxLandscapeWidth: 560,
      }}
    >
      <View testID="showcase.cart.sheet" style={styles.sheet}>
        <Grabber />
        <View style={styles.header}>
          <View style={styles.headerText}>
            <Text style={styles.title}>Office order</Text>
            <Text style={styles.subtitle}>
              {cartCount} items for Friday team breakfast
            </Text>
          </View>
          <CloseButton
            testID="showcase.cart.close"
            onPress={() => props.sheetRef.current?.hide()}
          />
        </View>
        <FlatList
          testID="showcase.cart.list"
          style={styles.list}
          data={cart}
          keyExtractor={keyExtractor}
          renderItem={renderItem}
          ItemSeparatorComponent={Separator}
          onLayout={() => props.sheetRef.current?.attachScrollViewToSheet()}
        />
        <View style={[styles.footer, { paddingBottom: insets.bottom + 16 }]}>
          <View style={styles.totalRow}>
            <Text style={styles.totalLabel}>Total</Text>
            <Text style={styles.totalValue}>{formatPrice(cartTotal)}</Text>
          </View>
          <ActionButton
            testID="showcase.cart.checkout"
            label="Checkout"
            onPress={() => props.sheetRef.current?.hide()}
          />
        </View>
      </View>
    </FittedSheet>
  );
};

const styles = StyleSheet.create({
  sheet: {
    flexShrink: 1,
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingBottom: 16,
    gap: 16,
  },

  headerText: {
    flex: 1,
    gap: 4,
  },

  title: {
    fontSize: 22,
    fontWeight: '700',
    color: colors.text,
  },

  subtitle: {
    fontSize: 15,
    color: colors.muted,
  },

  list: {
    flexShrink: 1,
  },

  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingVertical: 12,
    gap: 16,
  },

  rowText: {
    flex: 1,
    gap: 2,
  },

  rowName: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
  },

  rowDetails: {
    fontSize: 14,
    color: colors.muted,
  },

  rowPrice: {
    alignItems: 'flex-end',
    gap: 2,
  },

  rowTotal: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
  },

  rowQuantity: {
    fontSize: 14,
    color: colors.muted,
  },

  separator: {
    height: StyleSheet.hairlineWidth,
    marginLeft: 88,
    backgroundColor: colors.border,
  },

  footer: {
    paddingHorizontal: 24,
    paddingTop: 16,
    gap: 16,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: colors.border,
  },

  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  totalLabel: {
    fontSize: 17,
    fontWeight: '600',
    color: colors.text,
  },

  totalValue: {
    fontSize: 17,
    fontWeight: '700',
    color: colors.text,
  },
});
