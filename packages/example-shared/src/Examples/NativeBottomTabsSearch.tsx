import { useState } from 'react';
import { Button, StyleSheet, Text, View } from 'react-native';
import { createNativeBottomTabNavigator } from '@bottom-tabs/react-navigation';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Albums } from '../Screens/Albums';
import { Contacts } from '../Screens/Contacts';

const Tab = createNativeBottomTabNavigator();
const SearchStack = createNativeStackNavigator();

function SearchScreen() {
  return (
    <View style={styles.screen}>
      <Text>Search screen</Text>
    </View>
  );
}

function SearchStackScreen() {
  return (
    <SearchStack.Navigator>
      <SearchStack.Screen
        name="SearchScreen"
        component={SearchScreen}
        options={{
          title: 'Search',
          headerSearchBarOptions: {
            placement: 'integrated',
            allowToolbarIntegration: true,
          },
        }}
      />
    </SearchStack.Navigator>
  );
}

export default function NativeBottomTabsSearch() {
  const [badge, setBadge] = useState(0);
  const [activatesSearch, setActivatesSearch] = useState(true);
  const searchActivation = activatesSearch ? 'searchTabSelection' : 'automatic';

  return (
    // The prop is read on mount, so a new value needs a new key.
    <Tab.Navigator key={searchActivation} searchActivation={searchActivation}>
      <Tab.Screen
        name="Home"
        options={{
          tabBarIcon: () => ({ sfSymbol: 'house' }),
          tabBarBadge: badge ? String(badge) : undefined,
        }}
      >
        {() => (
          <View style={styles.screen}>
            <Text>searchActivation: {searchActivation}</Text>
            <Button
              title="Toggle search activation"
              onPress={() => setActivatesSearch((value) => !value)}
            />
            <Button
              title="Update badge"
              onPress={() => setBadge((value) => value + 1)}
            />
          </View>
        )}
      </Tab.Screen>
      <Tab.Screen
        name="Albums"
        component={Albums}
        options={{ tabBarIcon: () => ({ sfSymbol: 'square.grid.2x2' }) }}
      />
      <Tab.Screen
        name="Contacts"
        component={Contacts}
        options={{ tabBarIcon: () => ({ sfSymbol: 'person' }) }}
      />
      <Tab.Screen
        name="Search"
        component={SearchStackScreen}
        options={{
          tabBarIcon: () => ({ sfSymbol: 'magnifyingglass' }),
          role: 'search',
        }}
      />
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
  },
});
