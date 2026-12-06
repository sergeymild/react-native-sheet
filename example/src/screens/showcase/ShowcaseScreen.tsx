import { useLayoutEffect, useRef, useState } from 'react';
import {
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { FittedSheetRef } from 'react-native-sheet2';

import { EmojiTile } from './components/EmojiTile';
import {
  type AddedLine,
  cartCount,
  type Favorite,
  favorites as initialFavorites,
  featured,
  type Product,
  products,
} from './data';
import { AddedSheet } from './sheets/AddedSheet';
import { CartSheet } from './sheets/CartSheet';
import { CheckoutFooter } from './sheets/CheckoutFooter';
import { NoteSheet } from './sheets/NoteSheet';
import { ProductSheet } from './sheets/ProductSheet';
import { RemoveDialog } from './sheets/RemoveDialog';
import { TrackerSheet } from './sheets/TrackerSheet';
import { colors, formatPrice, radius } from './theme';

export const ShowcaseScreen = () => {
  const nav = useNavigation<any>();
  const insets = useSafeAreaInsets();
  const productRef = useRef<FittedSheetRef>(null);
  const addedRef = useRef<FittedSheetRef>(null);
  const cartRef = useRef<FittedSheetRef>(null);
  const noteRef = useRef<FittedSheetRef>(null);
  const dialogRef = useRef<FittedSheetRef>(null);
  const trackerRef = useRef<FittedSheetRef>(null);
  const footerRef = useRef<FittedSheetRef>(null);
  const [note, setNote] = useState('');
  const [favorites, setFavorites] = useState(initialFavorites);
  const [count, setCount] = useState(cartCount);

  useLayoutEffect(() => {
    nav.setOptions({ headerShown: false });
  }, [nav]);

  const onProductPress = (product: Product) => {
    productRef.current?.show(product);
  };

  const onAdd = (line: AddedLine) => {
    setCount((value) => value + 1);
    addedRef.current?.show(line);
  };

  const onRemove = (favorite: Favorite) => {
    setFavorites((current) =>
      current.filter((item) => item.id !== favorite.id)
    );
  };

  const productTestID = (product: Product, index: number) =>
    index === 0 ? 'showcase.product' : `showcase.product.item.${product.id}`;

  const favoriteTestID = (
    favorite: Favorite,
    index: number,
    feature: string,
    action: string
  ) =>
    index === 0
      ? `showcase.${feature}`
      : `showcase.favorites.${favorite.id}.${action}`;

  return (
    <View testID="showcase.screen" style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <ScrollView
        contentContainerStyle={[
          styles.content,
          {
            paddingTop: insets.top + 16,
            paddingBottom: insets.bottom + 128,
          },
        ]}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.topBar}>
          <View>
            <Text style={styles.greeting}>Good morning, Anna</Text>
            <Text style={styles.brand}>Bloom Coffee</Text>
          </View>
          <TouchableOpacity
            testID="showcase.cart"
            accessibilityLabel="Cart"
            activeOpacity={0.8}
            style={styles.cartButton}
            onPress={() => cartRef.current?.show()}
          >
            <Text style={styles.cartIcon}>🛍️</Text>
            <View style={styles.badge}>
              <Text style={styles.badgeText}>{count}</Text>
            </View>
          </TouchableOpacity>
        </View>

        <View style={styles.banner}>
          <View style={styles.bannerText}>
            <Text style={styles.bannerTag}>Seasonal</Text>
            <Text style={styles.bannerTitle}>{featured.name}</Text>
            <Text style={styles.bannerPrice}>
              from {formatPrice(featured.price)}
            </Text>
            <TouchableOpacity
              testID="showcase.stack"
              activeOpacity={0.8}
              style={styles.bannerButton}
              onPress={() => onProductPress(featured)}
            >
              <Text style={styles.bannerButtonLabel}>Order now</Text>
            </TouchableOpacity>
          </View>
          <Text style={styles.bannerEmoji}>{featured.emoji}</Text>
        </View>

        <View style={styles.quickRow}>
          <TouchableOpacity
            testID="showcase.order-tracker"
            activeOpacity={0.8}
            style={styles.quick}
            onPress={() => trackerRef.current?.show()}
          >
            <Text style={styles.quickIcon}>🛵</Text>
            <Text style={styles.quickTitle}>Order #2041</Text>
            <Text style={styles.quickAccent}>Track · 6 min</Text>
          </TouchableOpacity>
          <TouchableOpacity
            testID="showcase.note"
            activeOpacity={0.8}
            style={styles.quick}
            onPress={() => noteRef.current?.show()}
          >
            <Text style={styles.quickIcon}>✍️</Text>
            <Text style={styles.quickTitle}>Note for barista</Text>
            <Text
              style={note ? styles.quickValue : styles.quickAccent}
              numberOfLines={1}
            >
              {note || 'Add a note'}
            </Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.sectionTitle}>Popular today</Text>
        <View style={styles.grid}>
          {products.map((product, index) => (
            <TouchableOpacity
              key={product.id}
              testID={productTestID(product, index)}
              activeOpacity={0.8}
              style={styles.product}
              onPress={() => onProductPress(product)}
            >
              <EmojiTile emoji={product.emoji} tint={product.tint} size={64} />
              <View style={styles.productText}>
                <Text style={styles.productName} numberOfLines={1}>
                  {product.name}
                </Text>
                <Text style={styles.productDescription} numberOfLines={2}>
                  {product.description}
                </Text>
              </View>
              <View style={styles.productFooter}>
                <Text style={styles.productPrice}>
                  {formatPrice(product.price)}
                </Text>
                <View style={styles.plus}>
                  <Text style={styles.plusLabel}>+</Text>
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </View>
        <Text style={styles.sectionTitle}>Your favourites</Text>
        <View style={styles.card}>
          {favorites.length === 0 && (
            <TouchableOpacity
              testID="showcase.favorites.restore"
              style={styles.empty}
              onPress={() => setFavorites(initialFavorites)}
            >
              <Text style={styles.emptyText}>No favourites yet</Text>
              <Text style={styles.quickAccent}>Restore</Text>
            </TouchableOpacity>
          )}
          {favorites.map((favorite, index) => (
            <View
              key={favorite.id}
              style={[styles.favorite, index > 0 && styles.favoriteDivider]}
            >
              <EmojiTile
                emoji={favorite.emoji}
                tint={favorite.tint}
                size={48}
              />
              <View style={styles.favoriteText}>
                <Text style={styles.favoriteTitle} numberOfLines={1}>
                  {favorite.title}
                </Text>
                <Text style={styles.favoriteItems} numberOfLines={1}>
                  {favorite.items}
                </Text>
              </View>
              <TouchableOpacity
                testID={favoriteTestID(favorite, index, 'footer', 'reorder')}
                activeOpacity={0.8}
                style={styles.reorder}
                onPress={() => footerRef.current?.show(favorite)}
              >
                <Text style={styles.reorderLabel}>
                  {formatPrice(favorite.total)}
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                testID={favoriteTestID(favorite, index, 'dialog', 'remove')}
                accessibilityLabel="Remove"
                hitSlop={8}
                style={styles.remove}
                onPress={() => dialogRef.current?.show(favorite)}
              >
                <Text style={styles.removeIcon}>✕</Text>
              </TouchableOpacity>
            </View>
          ))}
        </View>
      </ScrollView>

      <TrackerSheet sheetRef={trackerRef} />
      <CheckoutFooter sheetRef={footerRef} />
      <ProductSheet sheetRef={productRef} onAdd={onAdd} />
      <AddedSheet
        sheetRef={addedRef}
        onDismiss={() => productRef.current?.hide()}
      />
      <CartSheet sheetRef={cartRef} />
      <NoteSheet sheetRef={noteRef} note={note} onSave={setNote} />
      <RemoveDialog sheetRef={dialogRef} onRemove={onRemove} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },

  content: {
    paddingHorizontal: 16,
    gap: 16,
  },

  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 8,
    paddingBottom: 8,
  },

  greeting: {
    fontSize: 15,
    color: colors.muted,
  },

  brand: {
    marginTop: 2,
    fontSize: 28,
    fontWeight: '800',
    letterSpacing: -0.5,
    color: colors.text,
  },

  cartButton: {
    width: 48,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 24,
    backgroundColor: colors.surface,
  },

  cartIcon: {
    fontSize: 22,
  },

  badge: {
    position: 'absolute',
    top: -2,
    right: -2,
    minWidth: 20,
    height: 20,
    paddingHorizontal: 4,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 10,
    borderWidth: 2,
    borderColor: colors.background,
    backgroundColor: colors.accent,
  },

  badgeText: {
    fontSize: 11,
    fontWeight: '700',
    color: colors.onAccent,
  },

  banner: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 24,
    borderRadius: radius.lg,
    backgroundColor: colors.accent,
    overflow: 'hidden',
  },

  bannerText: {
    flex: 1,
    alignItems: 'flex-start',
    gap: 4,
  },

  bannerTag: {
    fontSize: 13,
    fontWeight: '700',
    letterSpacing: 0.5,
    textTransform: 'uppercase',
    color: colors.accentSoft,
  },

  bannerTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: colors.onAccent,
  },

  bannerPrice: {
    fontSize: 15,
    color: colors.accentSoft,
  },

  bannerButton: {
    marginTop: 12,
    height: 40,
    paddingHorizontal: 16,
    justifyContent: 'center',
    borderRadius: 20,
    backgroundColor: colors.surface,
  },

  bannerButtonLabel: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.accent,
  },

  bannerEmoji: {
    fontSize: 72,
  },

  quickRow: {
    flexDirection: 'row',
    gap: 16,
  },

  quick: {
    flex: 1,
    padding: 16,
    gap: 4,
    borderRadius: radius.lg,
    backgroundColor: colors.surface,
  },

  quickIcon: {
    marginBottom: 4,
    fontSize: 24,
  },

  quickTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
  },

  quickAccent: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.accent,
  },

  quickValue: {
    fontSize: 14,
    color: colors.muted,
  },

  sectionTitle: {
    marginTop: 8,
    paddingHorizontal: 8,
    fontSize: 20,
    fontWeight: '700',
    color: colors.text,
  },

  card: {
    paddingHorizontal: 16,
    borderRadius: radius.lg,
    backgroundColor: colors.surface,
  },

  empty: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 24,
  },

  emptyText: {
    fontSize: 15,
    color: colors.muted,
  },

  favorite: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    gap: 16,
  },

  favoriteDivider: {
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: colors.border,
  },

  favoriteText: {
    flex: 1,
    gap: 2,
  },

  favoriteTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
  },

  favoriteItems: {
    fontSize: 14,
    color: colors.muted,
  },

  reorder: {
    height: 32,
    paddingHorizontal: 12,
    justifyContent: 'center',
    borderRadius: 16,
    backgroundColor: colors.accentSoft,
  },

  reorderLabel: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.accent,
  },

  remove: {
    width: 24,
    alignItems: 'center',
  },

  removeIcon: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.faint,
  },

  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16,
  },

  product: {
    flexBasis: '45%',
    flexGrow: 1,
    padding: 16,
    gap: 16,
    borderRadius: radius.lg,
    backgroundColor: colors.surface,
  },

  productText: {
    gap: 4,
  },

  productName: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
  },

  productDescription: {
    fontSize: 13,
    lineHeight: 18,
    color: colors.muted,
  },

  productFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  productPrice: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.text,
  },

  plus: {
    width: 32,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 16,
    backgroundColor: colors.accent,
  },

  plusLabel: {
    fontSize: 20,
    fontWeight: '600',
    lineHeight: 22,
    color: colors.onAccent,
  },
});
