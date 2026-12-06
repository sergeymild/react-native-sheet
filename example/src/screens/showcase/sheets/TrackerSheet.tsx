import type { RefObject } from 'react';
import { Platform, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { FittedSheet, type FittedSheetRef } from 'react-native-sheet2';

import { ActionButton } from '../components/ActionButton';
import { EmojiTile } from '../components/EmojiTile';
import { Grabber } from '../components/Grabber';
import { colors, radius } from '../theme';

const steps = [
  { id: 'received', title: 'Order received', time: '9:41' },
  { id: 'preparing', title: 'Maria is making your drinks', time: '9:43' },
  { id: 'ready', title: 'Ready for pickup', time: '~9:49' },
  { id: 'collected', title: 'Collected', time: '' },
];

const currentStep = 1;

const COLLAPSED = Platform.OS === 'android' ? 116 : 104;

interface Props {
  sheetRef: RefObject<FittedSheetRef | null>;
}

export const TrackerSheet = (props: Props) => {
  const insets = useSafeAreaInsets();

  return (
    <FittedSheet
      ref={props.sheetRef}
      params={{
        useInlinePresentation: true,
        collapsedHeight: COLLAPSED + insets.bottom,
        overlayOpacity: 0,
        backgroundColor: colors.surface,
        topLeftRightCornerRadius: radius.lg,
        maxPortraitWidth: 560,
        maxLandscapeWidth: 560,
      }}
    >
      <View
        testID="showcase.order-tracker.sheet"
        style={[styles.sheet, { paddingBottom: insets.bottom + 16 }]}
      >
        <Grabber />
        <View style={styles.summary}>
          <EmojiTile emoji="☕" tint="#F1E6DA" size={48} />
          <View style={styles.summaryText}>
            <Text style={styles.title}>Order #2041 · Preparing</Text>
            <Text style={styles.subtitle}>Ready in about 6 min</Text>
          </View>
        </View>
        <View style={styles.progress}>
          {steps.map((step, index) => (
            <View
              key={step.id}
              style={[
                styles.progressSegment,
                index <= currentStep && styles.progressDone,
              ]}
            />
          ))}
        </View>
        <View style={styles.steps}>
          {steps.map((step, index) => (
            <View key={step.id} style={styles.step}>
              <View
                style={[
                  styles.dot,
                  index <= currentStep && styles.dotDone,
                  index === currentStep && styles.dotCurrent,
                ]}
              />
              <Text
                style={[
                  styles.stepTitle,
                  index > currentStep && styles.stepPending,
                ]}
              >
                {step.title}
              </Text>
              <Text style={styles.stepTime}>{step.time}</Text>
            </View>
          ))}
        </View>
        <View style={styles.pickup}>
          <Text style={styles.pickupLabel}>Pickup</Text>
          <Text style={styles.pickupValue}>Bloom Coffee, 42 Ledra St</Text>
        </View>
        <ActionButton
          testID="showcase.order-tracker.close"
          label="Hide tracker"
          variant="secondary"
          onPress={() => props.sheetRef.current?.hide()}
        />
      </View>
    </FittedSheet>
  );
};

const styles = StyleSheet.create({
  sheet: {
    paddingHorizontal: 24,
    gap: 16,
  },

  summary: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },

  summaryText: {
    flex: 1,
    gap: 2,
  },

  title: {
    fontSize: 17,
    fontWeight: '700',
    color: colors.text,
  },

  subtitle: {
    fontSize: 15,
    color: colors.accent,
  },

  progress: {
    flexDirection: 'row',
    gap: 4,
  },

  progressSegment: {
    flex: 1,
    height: 4,
    borderRadius: 2,
    backgroundColor: colors.fill,
  },

  progressDone: {
    backgroundColor: colors.accent,
  },

  steps: {
    gap: 16,
    paddingTop: 8,
  },

  step: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },

  dot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: colors.fill,
  },

  dotDone: {
    backgroundColor: colors.accent,
  },

  dotCurrent: {
    borderWidth: 3,
    borderColor: colors.accentSoft,
  },

  stepTitle: {
    flex: 1,
    fontSize: 16,
    color: colors.text,
  },

  stepPending: {
    color: colors.faint,
  },

  stepTime: {
    fontSize: 14,
    color: colors.muted,
  },

  pickup: {
    padding: 16,
    gap: 4,
    borderRadius: radius.md,
    backgroundColor: colors.background,
  },

  pickupLabel: {
    fontSize: 13,
    fontWeight: '600',
    letterSpacing: 0.5,
    textTransform: 'uppercase',
    color: colors.muted,
  },

  pickupValue: {
    fontSize: 16,
    color: colors.text,
  },
});
