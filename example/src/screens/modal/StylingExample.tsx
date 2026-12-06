import { useRef, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { Button } from '../../components/button';
import { FittedSheet, type FittedSheetRef } from 'react-native-sheet2';

const COLORS = ['white', '#fde68a', '#bfdbfe', '#fecaca'];
const RADIUSES = [0, 20, 40];
const SIZES = [
  'fit content',
  'minHeight 400',
  'maxHeight 200',
  'maxHeight 500 applied to minHeight',
];

export const StylingExample = () => {
  const sheetRef = useRef<FittedSheetRef>(null);
  const [color, setColor] = useState(0);
  const [radius, setRadius] = useState(1);
  const [size, setSize] = useState(0);
  const [narrow, setNarrow] = useState(false);
  const [card, setCard] = useState(false);

  return (
    <View style={styles.container}>
      <Button
        testID="styling.color"
        label={`backgroundColor: ${COLORS[color]}`}
        onPress={() => setColor((i) => (i + 1) % COLORS.length)}
      />
      <Button
        testID="styling.radius"
        label={`topLeftRightCornerRadius: ${RADIUSES[radius]}`}
        onPress={() => setRadius((i) => (i + 1) % RADIUSES.length)}
      />
      <Button
        testID="styling.size"
        label={`Height: ${SIZES[size]}`}
        onPress={() => setSize((i) => (i + 1) % SIZES.length)}
      />
      <Button
        testID="styling.width"
        label={`maxPortraitWidth 320: ${narrow}`}
        onPress={() => setNarrow((v) => !v)}
      />
      <Button
        testID="styling.root"
        label={`rootViewStyle card: ${card}`}
        onPress={() => setCard((v) => !v)}
      />
      <Button
        testID="styling.open"
        label="Present"
        onPress={() => sheetRef.current?.show()}
      />

      <FittedSheet
        key={`${color}-${radius}-${size}-${narrow}-${card}`}
        ref={sheetRef}
        rootViewStyle={card && styles.card}
        params={{
          backgroundColor: COLORS[color],
          topLeftRightCornerRadius: RADIUSES[radius],
          minHeight: size === 1 ? 400 : undefined,
          maxHeight: size === 2 ? 200 : size === 3 ? 500 : undefined,
          applyMaxHeightToMinHeight: size === 3,
          maxPortraitWidth: narrow ? 320 : undefined,
          maxLandscapeWidth: narrow ? 320 : undefined,
        }}
      >
        <View testID="styling.sheet" style={styles.sheet}>
          <Text style={styles.title}>Styled sheet</Text>
          <Text style={styles.text}>
            Content is 300 tall, so maxHeight 200 cuts it and minHeight 400
            stretches the sheet.
          </Text>
          <Button
            testID="styling.close"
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

  card: {
    marginHorizontal: 12,
    borderWidth: 2,
    borderColor: '#2563eb',
    overflow: 'hidden',
  },

  sheet: {
    height: 300,
    padding: 24,
    gap: 12,
  },

  title: {
    fontSize: 18,
    fontWeight: '700',
  },

  text: {
    fontSize: 14,
    color: '#333',
  },
});
