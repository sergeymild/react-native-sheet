import { type RefObject, useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { FittedSheet, type FittedSheetRef } from 'react-native-sheet2';

import { ActionButton } from '../components/ActionButton';
import { Chip } from '../components/Chip';
import { CloseButton } from '../components/CloseButton';
import { EmojiTile } from '../components/EmojiTile';
import { Grabber } from '../components/Grabber';
import {
  type AddedLine,
  drinkExtras,
  foodExtras,
  milks,
  type Option,
  type Product,
  sizes,
} from '../data';
import { colors, formatPrice, radius } from '../theme';

interface ContentProps {
  product: Product;
  onClose: () => void;
  onAdd: (line: AddedLine) => void;
}

const ProductContent = (props: ContentProps) => {
  const insets = useSafeAreaInsets();
  const drink = props.product.kind === 'drink';
  const extras = drink ? drinkExtras : foodExtras;
  const [size, setSize] = useState<Option>(sizes[1]!);
  const [milk, setMilk] = useState<Option>(milks[0]!);
  const [picked, setPicked] = useState<string[]>([]);
  const [customize, setCustomize] = useState(false);

  const pickedExtras = extras.filter((extra) => picked.includes(extra.id));
  const total =
    props.product.price +
    (drink ? size.price + milk.price : 0) +
    pickedExtras.reduce((sum, extra) => sum + extra.price, 0);

  const toggleExtra = (id: string) => {
    setPicked((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id]
    );
  };

  const onAddPress = () => {
    const details = [
      drink ? size.label : undefined,
      drink ? `${milk.label.toLowerCase()} milk` : undefined,
      ...pickedExtras.map((extra) => extra.label.toLowerCase()),
    ].filter(Boolean);
    props.onAdd({
      name: props.product.name,
      details: details.join(', '),
      total,
    });
  };

  return (
    <View
      testID="showcase.product.sheet"
      style={[styles.sheet, { paddingBottom: insets.bottom + 16 }]}
    >
      <Grabber />
      <View style={styles.header}>
        <EmojiTile
          emoji={props.product.emoji}
          tint={props.product.tint}
          size={72}
        />
        <View style={styles.headerText}>
          <Text style={styles.name}>{props.product.name}</Text>
          <Text style={styles.description}>{props.product.description}</Text>
        </View>
        <CloseButton testID="showcase.product.close" onPress={props.onClose} />
      </View>

      {drink && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Size</Text>
          <View style={styles.segments}>
            {sizes.map((option) => (
              <TouchableOpacity
                key={option.id}
                testID={`showcase.product.size.${option.id}`}
                activeOpacity={0.8}
                style={[
                  styles.segment,
                  option.id === size.id && styles.segmentSelected,
                ]}
                onPress={() => setSize(option)}
              >
                <Text
                  style={[
                    styles.segmentLabel,
                    option.id === size.id && styles.segmentLabelSelected,
                  ]}
                >
                  {option.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      )}

      <TouchableOpacity
        testID="showcase.product.customize"
        activeOpacity={0.8}
        style={styles.customize}
        onPress={() => setCustomize((value) => !value)}
      >
        <View>
          <Text style={styles.customizeTitle}>Customize</Text>
          <Text style={styles.customizeHint}>
            {drink ? 'Milk, extra shot, syrup' : 'Warm it up, add a spread'}
          </Text>
        </View>
        <Text style={styles.chevron}>{customize ? '−' : '+'}</Text>
      </TouchableOpacity>

      {customize && (
        <View style={styles.options}>
          {drink && (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Milk</Text>
              <View style={styles.chips}>
                {milks.map((option) => (
                  <Chip
                    key={option.id}
                    testID={`showcase.product.milk.${option.id}`}
                    label={option.label}
                    selected={option.id === milk.id}
                    onPress={() => setMilk(option)}
                  />
                ))}
              </View>
            </View>
          )}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Extras</Text>
            {extras.map((option) => (
              <TouchableOpacity
                key={option.id}
                testID={`showcase.product.extra.${option.id}`}
                activeOpacity={0.8}
                style={styles.extra}
                onPress={() => toggleExtra(option.id)}
              >
                <View
                  style={[
                    styles.check,
                    picked.includes(option.id) && styles.checkSelected,
                  ]}
                >
                  {picked.includes(option.id) && (
                    <Text style={styles.checkMark}>✓</Text>
                  )}
                </View>
                <Text style={styles.extraLabel}>{option.label}</Text>
                <Text style={styles.extraPrice}>
                  {option.price > 0 ? `+${formatPrice(option.price)}` : 'Free'}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      )}

      <ActionButton
        testID="showcase.product.add"
        label={`Add to order · ${formatPrice(total)}`}
        onPress={onAddPress}
      />
    </View>
  );
};

interface Props {
  sheetRef: RefObject<FittedSheetRef | null>;
  onAdd: (line: AddedLine) => void;
}

export const ProductSheet = (props: Props) => (
  <FittedSheet
    ref={props.sheetRef}
    params={{
      backgroundColor: colors.surface,
      topLeftRightCornerRadius: radius.lg,
      maxPortraitWidth: 560,
      maxLandscapeWidth: 560,
    }}
  >
    {(product: Product | null) =>
      product ? (
        <ProductContent
          key={product.id}
          product={product}
          onClose={() => props.sheetRef.current?.hide()}
          onAdd={props.onAdd}
        />
      ) : (
        <View />
      )
    }
  </FittedSheet>
);

const styles = StyleSheet.create({
  sheet: {
    paddingHorizontal: 24,
    gap: 24,
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },

  headerText: {
    flex: 1,
    gap: 4,
  },

  name: {
    fontSize: 22,
    fontWeight: '700',
    color: colors.text,
  },

  description: {
    fontSize: 15,
    lineHeight: 20,
    color: colors.muted,
  },

  section: {
    gap: 8,
  },

  sectionTitle: {
    fontSize: 13,
    fontWeight: '600',
    letterSpacing: 0.5,
    textTransform: 'uppercase',
    color: colors.muted,
  },

  segments: {
    flexDirection: 'row',
    padding: 4,
    gap: 4,
    borderRadius: radius.md,
    backgroundColor: colors.fill,
  },

  segment: {
    flex: 1,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 12,
  },

  segmentSelected: {
    backgroundColor: colors.surface,
    shadowColor: '#000000',
    shadowOpacity: 0.08,
    shadowRadius: 4,
    shadowOffset: {
      width: 0,
      height: 1,
    },
    elevation: 1,
  },

  segmentLabel: {
    fontSize: 15,
    fontWeight: '500',
    color: colors.muted,
  },

  segmentLabelSelected: {
    fontWeight: '600',
    color: colors.text,
  },

  customize: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 16,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderColor: colors.border,
  },

  customizeTitle: {
    fontSize: 17,
    fontWeight: '600',
    color: colors.text,
  },

  customizeHint: {
    marginTop: 2,
    fontSize: 14,
    color: colors.muted,
  },

  chevron: {
    fontSize: 24,
    fontWeight: '400',
    color: colors.accent,
  },

  options: {
    gap: 24,
  },

  chips: {
    flexDirection: 'row',
    gap: 8,
  },

  extra: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 48,
    gap: 16,
  },

  check: {
    width: 24,
    height: 24,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.sm,
    borderWidth: 2,
    borderColor: colors.border,
  },

  checkSelected: {
    borderColor: colors.accent,
    backgroundColor: colors.accent,
  },

  checkMark: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.onAccent,
  },

  extraLabel: {
    flex: 1,
    fontSize: 16,
    color: colors.text,
  },

  extraPrice: {
    fontSize: 15,
    color: colors.muted,
  },
});
