import { Text, View, Image, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
export default function NewsItem({ article }) {
    const navigation = useNavigation();
    return (
        <TouchableOpacity style={{ padding: 10 }} onPress={() =>
            navigation.navigate('Detail', { article })}>
            {article.urlToImage && (
                <Image source={{ uri: article.urlToImage }} style={{
                    height: 150,
                    borderRadius: 8
                }} />
            )}
            <Text style={{
                fontWeight: 'bold', marginTop: 8
            }}>{article.title}</Text>
        </TouchableOpacity>
    );
}
