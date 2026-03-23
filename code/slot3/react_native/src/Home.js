import { Button, Text, View } from "react-native";


export default function HomeScreen({ navigation }) {
  return (
    <View>
      <Text>Trang home nè</Text>
      <Button
        title="Chuyển sang Details"
        onPress={() => navigation.navigate('Details')}
      />
    </View>
  );
}