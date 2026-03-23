import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, TouchableOpacity, Image } from 'react-native';
import { useIsFocused } from '@react-navigation/native';
import * as Storage from '../storage/storage';

export default function HomeScreen({ navigation }) {
    const [places, setPlaces] = useState([]);
    const isFocused = useIsFocused();

    useEffect(() => {
        const load = async () => {
            const data = await Storage.getPlaces();
            setPlaces(data);
        };
        load();
    }, [isFocused]);

    return (
        <View style={{ flex: 1 }}>
            <Image source={require('../../assets/images/banner.png')} style={{ height: 150, width: '100%' }} />

            <FlatList
                data={places}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                    <TouchableOpacity onPress={() => navigation.navigate('Detail', { place: item })}>
                        <Text>{item.name} - {item.type} - ⭐{item.rating}</Text>
                        <Text>{item.visited ? 'Visited' : 'Not visited'}</Text>
                    </TouchableOpacity>
                )}
            />

            <TouchableOpacity onPress={() => navigation.navigate('AddScreen')}>
                <Text>➕ Add Destination</Text>
            </TouchableOpacity>
        </View>
    );
}