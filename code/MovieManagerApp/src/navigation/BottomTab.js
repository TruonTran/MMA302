// CE180610_Bui Tuan Huy 

import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons'; // Đảm bảo đã cài expo-vector-icons
import StackNavigator from './StackNavigator';
import StatisticsScreen from '../screens/StatisticsScreen';

const Tab = createBottomTabNavigator();

export default function BottomTab() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        // Cấu hình Icon cho từng Tab dựa trên tên
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;

          if (route.name === 'MoviesTab') {
            iconName = focused ? 'film' : 'film-outline';
          } else if (route.name === 'StatsTab') {
            iconName = focused ? 'bar-chart' : 'bar-chart-outline';
          }

          return <Ionicons name={iconName} size={size} color={color} />;
        },
        // Màu sắc khi được chọn và không được chọn (khớp với hình mẫu)
        tabBarActiveTintColor: '#3b5998', // Màu xanh dương đậm
        tabBarInactiveTintColor: '#8e8e93', // Màu xám
        tabBarStyle: {
          height: 60,
          paddingBottom: 8,
          paddingTop: 8,
          backgroundColor: '#ffffff',
          borderTopWidth: 1,
          borderTopColor: '#e0e0e0',
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '500',
        },
        headerShown: false, // Ẩn header mặc định của Tab để dùng header tùy chỉnh
      })}
    >
      {/* Tab 1: Danh sách phim (Dùng Stack để điều hướng sang Detail/Edit) */}
      <Tab.Screen 
        name="MoviesTab" 
        component={StackNavigator} 
        options={{ title: 'Movies' }} 
      />

      {/* Tab 2: Thống kê (Khớp với icon "Stats" trong hình mẫu) */}
      <Tab.Screen 
        name="StatsTab" 
        component={StatisticsScreen} 
        options={{ title: 'Stats' }} 
      />
    </Tab.Navigator>
  );
}