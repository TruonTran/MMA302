//CE180610_BUI TUAN HUY


import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import { MaterialIcons } from '@expo/vector-icons'; 

import HomeScreen from '../screens/HomeScreen';
import AddAlbumScreen from '../screens/AddAlbumScreen';
import FavoritesScreen from '../screens/FavoritesScreen';
import AlbumDetailScreen from '../screens/AlbumDetailScreen';
import UpdateAlbumScreen from '../screens/UpdateAlbumScreen';

const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();

const HomeStack = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="HomeScreen" component={HomeScreen} />
    <Stack.Screen name="AlbumDetail" component={AlbumDetailScreen} />
    <Stack.Screen name="UpdateAlbum" component={UpdateAlbumScreen} />
  </Stack.Navigator>
);

const AddStack = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="AddAlbumScreen" component={AddAlbumScreen} />
  </Stack.Navigator>
);

const AppNavigator = () => {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          tabBarIcon: ({ color, size }) => {
            let iconName;

            if (route.name === 'Home') {
              iconName = 'home';
            } else if (route.name === 'Add') {
              // Sử dụng 'add' thay vì 'add-circle' để chỉ có dấu cộng
              iconName = 'add'; 
            } else if (route.name === 'Favorites') {
              iconName = 'favorite';
            } else {
              iconName = 'help-outline';
            }

            return <MaterialIcons name={iconName} size={size} color={color} />;
          },
          tabBarActiveTintColor: '#2196F3',
          tabBarInactiveTintColor: 'gray', // Đảm bảo icon sẽ có màu xám khi không được chọn
          headerShown: false,
        })}
      >
        <Tab.Screen name="Home" component={HomeStack} />
        <Tab.Screen name="Add" component={AddStack} />
        <Tab.Screen name="Favorites" component={FavoritesScreen} />
      </Tab.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;