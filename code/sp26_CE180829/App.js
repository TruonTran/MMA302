import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import TabNavigator from './src/navigation/TabNavigator';

import { GestureHandlerRootView } from 'react-native-gesture-handler';

import AddPlaceScreen from './src/screens/AddPlaceScreen';
import DetailScreen from './src/screens/DetailScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <NavigationContainer>
        <Stack.Navigator>
          <Stack.Screen name="Main" component={TabNavigator} options={{ headerShown: false }} />
          <Stack.Screen name="Add" component={AddPlaceScreen} options={{ title: 'Add Place', headerShown: false }} />
          <Stack.Screen name="Detail" component={DetailScreen} options={{ title: 'Place Details', headerShown: false }} />
        </Stack.Navigator>
      </NavigationContainer>
    </GestureHandlerRootView>
  );
}