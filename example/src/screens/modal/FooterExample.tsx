import { useRef } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { Button } from '../../components/button';
import { FittedSheet, type FittedSheetRef } from 'react-native-sheet2';

export const FooterExample = () => {
  const sheetRef = useRef<FittedSheetRef>(null);

  return (
    <View style={styles.container}>
      <Text style={styles.hint}>
        presentationStyle 'footer' with useInlinePresentation pins a static bar
        to the bottom. It has no drag gesture and no dim, the screen stays
        interactive.
      </Text>
      <Button
        testID="footer.open"
        label="Show footer"
        onPress={() => sheetRef.current?.show()}
      />

      <FittedSheet
        ref={sheetRef}
        params={{
          presentationStyle: 'footer',
          useInlinePresentation: true,
          backgroundColor: 'white',
        }}
      >
        <View testID="footer.sheet" style={styles.footer}>
          <Text style={styles.footerText}>Pinned footer</Text>
          <Button
            testID="footer.close"
            label="Hide footer"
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

  footer: {
    padding: 16,
    gap: 8,
  },

  footerText: {
    fontSize: 16,
    fontWeight: '600',
  },
});
