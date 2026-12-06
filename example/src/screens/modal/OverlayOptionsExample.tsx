import { useRef, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { Button } from '../../components/button';
import { FittedSheet, type FittedSheetRef } from 'react-native-sheet2';

const OPACITIES = [-1, 0, 0.3, 0.8];

export const OverlayOptionsExample = () => {
  const sheetRef = useRef<FittedSheetRef>(null);
  const [opacityIndex, setOpacityIndex] = useState(0);
  const [tapDismiss, setTapDismiss] = useState(true);
  const [inline, setInline] = useState(false);
  const [taps, setTaps] = useState(0);
  const opacity = OPACITIES[opacityIndex] ?? -1;

  return (
    <View style={styles.container}>
      <Text style={styles.hint}>
        overlayOpacity -1 keeps the platform default. With 0 and an inline sheet
        the touches pass through to the screen: tap the counter while the sheet
        is open.
      </Text>
      <Button
        testID="overlay-options.opacity"
        label={`overlayOpacity: ${opacity} (tap to change)`}
        onPress={() => setOpacityIndex((i) => (i + 1) % OPACITIES.length)}
      />
      <Button
        testID="overlay-options.tap-dismiss"
        label={`dismissOnOverlayTap: ${tapDismiss} (tap to toggle)`}
        onPress={() => setTapDismiss((v) => !v)}
      />
      <Button
        testID="overlay-options.inline"
        label={`useInlinePresentation: ${inline} (tap to toggle)`}
        onPress={() => setInline((v) => !v)}
      />
      <Button
        testID="overlay-options.counter"
        label={`Background taps: ${taps}`}
        onPress={() => setTaps((n) => n + 1)}
      />
      <Button
        testID="overlay-options.open"
        label="Present"
        onPress={() => sheetRef.current?.show()}
      />

      <FittedSheet
        key={`${opacity}-${tapDismiss}-${inline}`}
        ref={sheetRef}
        params={{
          maxHeight: 220,
          backgroundColor: 'white',
          topLeftRightCornerRadius: 20,
          useInlinePresentation: inline,
          dismissOnOverlayTap: tapDismiss,
          overlayOpacity: opacity,
        }}
      >
        <View testID="overlay-options.sheet" style={styles.sheet}>
          <Text style={styles.title}>overlayOpacity {opacity}</Text>
          <Text style={styles.text}>
            Tap outside the sheet: it closes only when dismissOnOverlayTap is
            true.
          </Text>
          <Button
            testID="overlay-options.close"
            label="Close"
            onPress={() => sheetRef.current?.hide()}
          />
        </View>
      </FittedSheet>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    gap: 12,
  },

  hint: {
    fontSize: 14,
    color: '#555',
  },

  sheet: {
    padding: 24,
    gap: 12,
  },

  title: {
    fontSize: 18,
    fontWeight: '700',
  },

  text: {
    fontSize: 14,
    color: '#555',
  },
});
