//CE180610_BUI TUAN HUY
import React from 'react';
import { View, TextInput, StyleSheet } from 'react-native';

const InputField = ({ value, onChangeText, placeholder, keyboardType = 'default', editable = true }) => {
  return (
    <View style={styles.container}>
      <TextInput
        style={[styles.input, !editable && { color: '#666' }]}
        value={value?.toString()}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor="#999"
        keyboardType={keyboardType}
        editable={editable}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: 10,
    borderBottomWidth: 1.5,
    borderBottomColor: '#333',
  },
  input: {
    height: 40,
    fontSize: 16,
    color: '#000',
    paddingBottom: 5,
  },
});

export default InputField;