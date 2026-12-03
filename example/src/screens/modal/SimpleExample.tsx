import React, { useCallback, useMemo, useRef } from 'react';
import { StyleSheet, View } from 'react-native';

import { Button } from '../../components/button';
import { ContactItem } from '../../components/contactItem';
import { createContactListMockData } from '../../utilities/createMockData';
import { FittedSheet, type FittedSheetRef } from 'react-native-sheet2';

const Sim: React.FC = () => {
  const data = useMemo(() => createContactListMockData(100), []);
  const renderItem = useCallback(
    (item: any, index: number) => (
      <ContactItem
        key={`${item.name}.${index}`}
        title={`${index}: ${item.name}`}
        subTitle={item.jobTitle}
      />
    ),
    []
  );

  return <View>{data.map(renderItem)}</View>;
};

export const SimpleExample = () => {
  // refs
  const bottomSheetRef = useRef<FittedSheetRef>(null);

  // callbacks
  const handlePresentPress = useCallback(() => {
    bottomSheetRef.current!.show();
  }, []);

  return (
    <View style={styles.container}>
      <Button label="Present" onPress={handlePresentPress} />

      <FittedSheet
        ref={bottomSheetRef}
        params={{
          backgroundColor: 'yellow',
          topLeftRightCornerRadius: 20,
          maxHeight: 300,
        }}
      >
        <View style={styles.contentContainerStyle}>
          <Sim />
        </View>
      </FittedSheet>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    paddingTop: 100,
  },
  contentContainerStyle: {
    paddingTop: 12,
    paddingBottom: 12,
    paddingHorizontal: 16,
  },
});
