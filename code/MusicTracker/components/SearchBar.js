//CE180610_BUI TUAN HUY


import React from 'react';
import { View, TextInput, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons'; // Expo mặc định có thư viện này

const SearchBar = ({ value, onChangeText }) => {
  return (
    <View style={styles.container}>
      {/* Icon kính lúp */}
      <Ionicons name="search" size={20} color="#999" style={styles.icon} />
      
      <TextInput
        style={styles.input}
        placeholder="Search albums..."
        value={value}
        onChangeText={onChangeText}
        placeholderTextColor="#999"
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#e9ecef', // Màu nền xám nhạt giống hình
    borderRadius: 8,
    marginHorizontal: 10,
    marginVertical: 10,
    paddingHorizontal: 10,
    height: 45,
  },
  icon: {
    marginRight: 8,
  },
  input: {
    flex: 1,
    height: '100%',
    fontSize: 16,
    color: '#000',
  },
});

export default SearchBar;