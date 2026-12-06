import { useRef } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { Button } from '../../components/button';
import { FittedSheet, type FittedSheetRef } from 'react-native-sheet2';

export const CollapsedExample = () => {
  const sheetRef = useRef<FittedSheetRef>(null);

  return (
    <View style={styles.container}>
      <Text style={styles.hint}>
        An inline sheet with collapsedHeight rests at 120 and expands to its
        content height when you drag it up. The screen behind stays interactive.
      </Text>
      <Button
        testID="collapsed.open"
        label="Show sheet"
        onPress={() => sheetRef.current?.show()}
      />

      <FittedSheet
        ref={sheetRef}
        params={{
          useInlinePresentation: true,
          collapsedHeight: 120,
          maxHeight: 400,
          backgroundColor: 'white',
          topLeftRightCornerRadius: 20,
        }}
      >
        <View testID="collapsed.sheet" style={styles.sheet}>
          <Text style={styles.title}>Drag me up</Text>
          <Text style={styles.text}>
            Only the top part is visible while the sheet is collapsed. The rest
            appears when it is expanded.
          </Text>
          <View style={styles.block} />
          <Button
            testID="collapsed.close"
            label="Hide sheet"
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
    height: 400,
    padding: 24,
    gap: 12,
  },

  title: {
    fontSize: 20,
    fontWeight: '700',
  },

  text: {
    fontSize: 14,
    color: '#555',
  },

  block: {
    height: 120,
    borderRadius: 12,
    backgroundColor: '#dbeafe',
  },
});
