import type { RefObject } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { FittedSheet, type FittedSheetRef } from 'react-native-sheet2';

import { ActionButton } from '../components/ActionButton';
import { Grabber } from '../components/Grabber';
import type { AddedLine } from '../data';
import { colors, formatPrice, radius } from '../theme';

interface ContentProps {
  line: AddedLine;
  onDone: () => void;
}

const AddedContent = (props: ContentProps) => {
  const insets = useSafeAreaInsets();

  return (
    <View
      testID="showcase.stack.sheet"
      style={[styles.sheet, { paddingBottom: insets.bottom + 16 }]}
    >
      <Grabber />
      <View style={styles.badge}>
        <Text style={styles.badgeMark}>✓</Text>
      </View>
      <View style={styles.text}>
        <Text style={styles.title}>Added to your order</Text>
        <Text style={styles.subtitle}>
          {props.line.name}
          {!!props.line.details && ` · ${props.line.details}`}
        </Text>
      </View>
      <View style={styles.summary}>
        <Text style={styles.summaryLabel}>Pickup at Ledra St, in 8 min</Text>
        <Text style={styles.summaryValue}>{formatPrice(props.line.total)}</Text>
      </View>
      <ActionButton
        testID="showcase.stack.done"
        label="Done"
        onPress={props.onDone}
      />
    </View>
  );
};

interface Props {
  sheetRef: RefObject<FittedSheetRef | null>;
  onDismiss: () => void;
}

export const AddedSheet = (props: Props) => (
  <FittedSheet
    ref={props.sheetRef}
    onSheetDismiss={props.onDismiss}
    params={{
      backgroundColor: colors.surface,
      topLeftRightCornerRadius: radius.lg,
      maxPortraitWidth: 560,
      maxLandscapeWidth: 560,
    }}
  >
    {(line: AddedLine | null) =>
      line ? (
        <AddedContent
          line={line}
          onDone={() => props.sheetRef.current?.hide()}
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
    alignItems: 'stretch',
    gap: 24,
  },

  badge: {
    alignSelf: 'center',
    width: 64,
    height: 64,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 32,
    backgroundColor: colors.accentSoft,
  },

  badgeMark: {
    fontSize: 28,
    fontWeight: '700',
    color: colors.accent,
  },

  text: {
    alignItems: 'center',
    gap: 8,
  },

  title: {
    fontSize: 22,
    fontWeight: '700',
    color: colors.text,
  },

  subtitle: {
    fontSize: 15,
    textAlign: 'center',
    color: colors.muted,
  },

  summary: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    borderRadius: radius.md,
    backgroundColor: colors.background,
  },

  summaryLabel: {
    fontSize: 15,
    color: colors.text,
  },

  summaryValue: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.text,
  },
});
