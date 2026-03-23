import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { Button, StyleSheet, Text, View, Image, TextInput, ScrollView } from 'react-native';

export default function App() {
  const [text, setText] = useState('');

  return (
    <View style={styles.container}>
      <Text>Open up App.js to start working on your app!</Text>
      <StatusBar style="auto" />
      <Text style={{ fontSize: 20, color: 'red' }}>Hello, React
        Native! </Text>
      <Button title="Press Me" onPress={() => alert('Button Pressed!')} />
      <Image
        source={require('./assets/fpt.png')}
        style={{ width: 64, height: 64, marginTop: 20 }}
      />
      <TextInput
        placeholder="Enter your name"
        value={text}
        onChangeText={setText}
        style={{ height: 40, borderColor: 'gray', borderWidth: 1 }}
      />
      <ScrollView>
        {Array(20)
          .fill()
          .map((_, i) => (
            <Text key={i}>Item {i + 1}</Text>
          ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
