import { Text, Image, ScrollView, Linking, Button } from 'react-native';
export default function DetailScreen({ route }) {
    const { article } = route.params;
    return (
        <ScrollView style={{ padding: 16 }}>
            {article.urlToImage && (
                <Image source={{ uri: article.urlToImage }} style={{
                    height: 200,
                    borderRadius: 10
                }} />
            )}
            <Text style={{
                fontSize: 24, fontWeight: 'bold', marginVertical: 10
            }}>{article.title}</Text>
            <Text style={{
                fontSize: 16, marginBottom: 10
            }}>{article.description}</Text>
            <Button title="Xem bài gốc" onPress={() =>
                Linking.openURL(article.url)} />
        </ScrollView>
    );
}
