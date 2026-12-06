import { useRef } from 'react';
import { Platform, StyleSheet, Text, View } from 'react-native';
import {
  createNativeStackNavigator,
  type NativeStackScreenProps,
} from '@react-navigation/native-stack';

import { Button } from '../../components/button';
import { FittedSheet, type FittedSheetRef } from 'react-native-sheet2';

type ReproStackParams = {
  Home: undefined;
  FullScreenModal: undefined;
};

const Stack = createNativeStackNavigator<ReproStackParams>();

const HomeScreen = ({
  navigation,
}: NativeStackScreenProps<ReproStackParams, 'Home'>) => {
  const sheetRef = useRef<FittedSheetRef>(null);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Full Screen Modal over Sheet</Text>
      <Text style={styles.description}>
        Press "Show Sheet", then tap "Open Full Screen Modal" from inside the
        sheet. The modal covers the sheet on both iOS and Android.{' '}
        {Platform.OS === 'ios'
          ? 'On iOS the sheet is still open after you close the modal.'
          : 'On Android the sheet is closed after you close the modal.'}
      </Text>

      <Button label="Show Sheet" onPress={() => sheetRef.current?.show()} />
      <Button
        label="Back to menu"
        onPress={() => navigation.getParent()?.goBack()}
      />

      <FittedSheet
        ref={sheetRef}
        params={{
          backgroundColor: 'white',
          topLeftRightCornerRadius: 16,
          useInlinePresentation: true,
        }}
      >
        <View style={styles.sheetContent}>
          <Text style={styles.sheetTitle}>Sheet is open</Text>
          <Text style={styles.sheetHint}>
            Open the full screen modal: it covers this sheet.
          </Text>
          <Button
            label="Open Full Screen Modal"
            onPress={() => navigation.navigate('FullScreenModal')}
          />
          <Button
            label="Dismiss Sheet"
            onPress={() => sheetRef.current?.hide()}
          />
        </View>
      </FittedSheet>
    </View>
  );
};

const FullScreenModalScreen = ({
  navigation,
}: NativeStackScreenProps<ReproStackParams, 'FullScreenModal'>) => (
  <View style={styles.modalContainer}>
    <Text style={styles.modalTitle}>Full Screen Modal</Text>
    <Text style={styles.modalBody}>
      The sheet from the previous screen is covered by this modal.
    </Text>
    <Button label="Close" onPress={() => navigation.goBack()} />
  </View>
);

export const FullScreenModalOverSheetExample = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="Home" component={HomeScreen} />
    <Stack.Screen
      name="FullScreenModal"
      component={FullScreenModalScreen}
      options={{ presentation: 'fullScreenModal' }}
    />
  </Stack.Navigator>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  description: {
    fontSize: 14,
    color: '#555',
    marginBottom: 16,
  },
  sheetContent: {
    padding: 24,
  },
  sheetTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 8,
  },
  sheetHint: {
    fontSize: 14,
    color: '#555',
    marginBottom: 16,
  },
  modalContainer: {
    flex: 1,
    backgroundColor: '#e53935',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  modalTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 16,
  },
  modalBody: {
    fontSize: 16,
    color: 'white',
    textAlign: 'center',
    marginBottom: 24,
  },
});
