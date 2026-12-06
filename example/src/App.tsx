import {
  SectionList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SheetProvider } from 'react-native-sheet2';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { NavigationContainer, useNavigation } from '@react-navigation/native';
import { type ScreenItem, sections } from './screens';

const Stack = createNativeStackNavigator<any>();

const keyExtractor = (item: ScreenItem) => item.id;

const renderSectionHeader = (info: { section: { title: string } }) => (
  <Text style={styles.header}>{info.section.title}</Text>
);

const Menu = () => {
  const nav = useNavigation<any>();

  const renderItem = (info: { item: ScreenItem }) => (
    <TouchableOpacity
      accessible={false}
      testID={`menu.${info.item.id}`}
      style={styles.row}
      onPress={() => nav.navigate(info.item.name)}
    >
      <Text style={styles.title}>{info.item.title}</Text>
      <Text style={styles.description}>{info.item.description}</Text>
    </TouchableOpacity>
  );

  return (
    <SectionList
      testID="menu.list"
      sections={sections}
      keyExtractor={keyExtractor}
      renderItem={renderItem}
      renderSectionHeader={renderSectionHeader}
      contentInsetAdjustmentBehavior="automatic"
    />
  );
};

export default function App() {
  return (
    <View style={styles.container}>
      <NavigationContainer>
        <Stack.Navigator>
          <Stack.Screen
            name="Buttons"
            component={Menu}
            options={{ title: 'react-native-sheet2' }}
          />
          {sections
            .flatMap((section) => section.data)
            .map((item) => (
              <Stack.Screen
                key={item.id}
                name={item.name}
                component={item.component}
                options={{
                  title: item.title,
                  presentation:
                    item.id === 'full-screen-modal-over-sheet'
                      ? 'fullScreenModal'
                      : 'card',
                }}
              />
            ))}
        </Stack.Navigator>
      </NavigationContainer>
      <SheetProvider addGlobalSheetView />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexGrow: 1,
  },
  header: {
    paddingHorizontal: 16,
    paddingTop: 20,
    paddingBottom: 6,
    fontSize: 13,
    fontWeight: '700',
    color: '#555',
    textTransform: 'uppercase',
    backgroundColor: '#f2f2f2',
  },
  row: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#ccc',
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: 'black',
  },
  description: {
    marginTop: 2,
    fontSize: 13,
    color: '#666',
  },
});
