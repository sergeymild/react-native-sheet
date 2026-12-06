import { useEffect, useRef, useState } from 'react';
import { Platform, ScrollView, StyleSheet, Text, View } from 'react-native';

import { Button } from '../../components/button';
import {
  addSheetTreeListener,
  FittedSheet,
  type FittedSheetRef,
  getSheetTreeLog,
  setSheetLogsEnabled,
} from 'react-native-sheet2';

export const LogsExample = () => {
  const sheetRef = useRef<FittedSheetRef>(null);
  const [enabled, setEnabled] = useState(false);
  const [log, setLog] = useState<string[]>([]);
  const [live, setLive] = useState<string[]>([]);

  useEffect(() => {
    if (Platform.OS !== 'android') return;
    const subscription = addSheetTreeListener((entry) =>
      setLive((entries) => [...entries, entry].slice(-20))
    );
    return () => subscription.remove();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.hint}>
        Toggle JS and native logs, present a sheet, then read the native view
        tree log. Live entries from addSheetTreeListener arrive on Android only;
        on iOS read getSheetTreeLog by hand.
      </Text>
      <Button
        testID="logs.toggle"
        label={`setSheetLogsEnabled: ${enabled} (tap to toggle)`}
        onPress={() => {
          setSheetLogsEnabled(!enabled);
          setEnabled(!enabled);
        }}
      />
      <Button
        testID="logs.open"
        label="Present a sheet"
        onPress={() => sheetRef.current?.show()}
      />
      <Button
        testID="logs.read"
        label="Read getSheetTreeLog()"
        onPress={() => setLog(getSheetTreeLog())}
      />

      <Text style={styles.label}>getSheetTreeLog</Text>
      <ScrollView testID="logs.tree" style={styles.box}>
        <Text style={styles.entry}>{log.join('\n') || 'empty'}</Text>
      </ScrollView>

      <Text style={styles.label}>
        {Platform.OS === 'android'
          ? 'addSheetTreeListener'
          : 'addSheetTreeListener (Android only)'}
      </Text>
      <ScrollView testID="logs.live" style={styles.box}>
        <Text style={styles.entry}>{live.join('\n') || 'empty'}</Text>
      </ScrollView>

      <FittedSheet
        ref={sheetRef}
        params={{ backgroundColor: 'white', maxHeight: 200 }}
      >
        <View testID="logs.sheet" style={styles.sheet}>
          <Text style={styles.title}>Logged sheet</Text>
          <Button
            testID="logs.close"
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

  label: {
    fontSize: 13,
    fontWeight: '700',
  },

  box: {
    flex: 1,
    padding: 8,
    backgroundColor: '#f3f4f6',
  },

  entry: {
    fontSize: 11,
    fontFamily: Platform.select({ ios: 'Menlo', default: 'monospace' }),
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
