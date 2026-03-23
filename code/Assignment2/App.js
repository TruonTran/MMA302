import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View } from 'react-native';
import { useEffect } from 'react';

import HomeScreen from './src/screens/HomeScreen';
import { initDatabase } from './src/database/Database';

// Bước đầu chạy app.js -> home screen -> task form/task list -> database -> validators 
export default function App() {
  // Bước 1: Khi app chạy, useEffect sẽ gọi initDatabase để tạo bảng database nếu chưa tồn tại
  useEffect(() => {
    initDatabase();   // tạo bảng database khi app chạy
  }, []);
  // Bước 2: HomeScreen sẽ hiển thị giao diện chính, từ đó người dùng có thể điều hướng đến TaskForm để thêm/sửa task hoặc TaskList để xem danh sách task
  return (
    <View style={styles.container}>
      <HomeScreen />
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});