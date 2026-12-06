import { useCallback, useState } from 'react';
import {
  ActivityIndicator,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

import { Button } from '../../components/button';
import {
  attachScrollViewToGlobalFittedSheet,
  presentGlobalFittedSheet,
} from 'react-native-sheet2';
import { ContactList } from '../../components/contactList';

const Child = () => {
  const [isLoading, setLoading] = useState<-1 | 0 | 1>(-1);
  return (
    <>
      {isLoading === -1 &&
        ((
          <TouchableOpacity
            style={{ height: 50, marginBottom: 50 }}
            onPress={() => {
              setLoading(0);
              setTimeout(() => setLoading(1), 2000);
            }}
          >
            <Text style={{ color: 'black' }}>Start</Text>
          </TouchableOpacity>
        ) as any)}
      {isLoading === 0 && (
        <View
          accessibilityLabel={'loading'}
          key={1}
          style={{
            width: '100%',
            alignItems: 'center',
            justifyContent: 'center',
            height: 200,
          }}
        >
          <ActivityIndicator />
        </View>
      )}
      {isLoading === 1 && (
        <ContactList
          count={50}
          onReady={() => {
            attachScrollViewToGlobalFittedSheet('globalSheet2');
          }}
        />
      )}
    </>
  );
};

export const LoaderExample = () => {
  const handlePresentPress = useCallback(() => {
    presentGlobalFittedSheet?.({
      name: 'globalSheet2',
      sheetProps: {
        params: {
          backgroundColor: 'white',
        },
      },
      children: <Child />,
    });
  }, []);

  return (
    <View style={styles.container}>
      <Button label="Present" onPress={handlePresentPress} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
  },
  contentContainerStyle: {
    paddingTop: 12,
    paddingBottom: 12,
    paddingHorizontal: 16,
    backgroundColor: 'white',
  },
});
