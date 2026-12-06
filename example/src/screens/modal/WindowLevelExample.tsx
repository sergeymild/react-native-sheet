import { useRef, useState } from 'react';
import { Alert, Platform, StyleSheet, Text, View } from 'react-native';

import { Button } from '../../components/button';
import { FittedSheet, type FittedSheetRef } from 'react-native-sheet2';

type Level = 'normal' | 'statusBar' | 'alert';

const LEVELS: Level[] = ['normal', 'statusBar', 'alert'];

export const WindowLevelExample = () => {
  const sheetRef = useRef<FittedSheetRef>(null);
  const [level, setLevel] = useState<Level>('alert');

  return (
    <View style={styles.container}>
      <Text style={styles.hint}>
        {Platform.OS === 'ios'
          ? 'windowLevel decides which UIWindow level the modal sheet lives on. Open the sheet and press Show alert to compare how it stacks with the status bar and system alerts.'
          : 'windowLevel is iOS only. On Android the sheet ignores it.'}
      </Text>
      <Button
        testID="window-level.level"
        label={`windowLevel: ${level} (tap to change)`}
        onPress={() =>
          setLevel((l) => LEVELS[(LEVELS.indexOf(l) + 1) % LEVELS.length]!)
        }
      />
      <Button
        testID="window-level.open"
        label="Present"
        onPress={() => sheetRef.current?.show()}
      />

      <FittedSheet
        key={level}
        ref={sheetRef}
        params={{
          maxHeight: 300,
          backgroundColor: 'white',
          topLeftRightCornerRadius: 20,
          windowLevel: level,
        }}
      >
        <View testID="window-level.sheet" style={styles.sheet}>
          <Text style={styles.title}>windowLevel {level}</Text>
          <Button
            testID="window-level.alert"
            label="Show alert"
            onPress={() => Alert.alert('Alert', `Sheet level: ${level}`)}
          />
          <Button
            testID="window-level.close"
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
});
