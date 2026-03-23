import React, { useEffect, useState } from 'react';
import { View, Text, FlatList } from 'react-native';
import * as Storage from '../storage/storage';
import { useIsFocused } from '@react-navigation/native';

export default function VisitedScreen() {
    const [places, setPlaces] = useState([]);
    const isFocused = useIsFocused();

    useEffect(() => {
        const load = async () => {
            const data = await Storage.getPlaces();
            setPlaces(data);
        };

        if (isFocused) {
            load();
        }
    }, [isFocused]);

    const visited = places.filter(p => p.visited);
    const unvisitedCount = places.filter(p => !p.visited).length;

    return (
        <View style={{ flex: 1, padding: 20 }}>
            {visited.length === 0 ? (
                <Text>No visited places yet</Text>
            ) : (
                <FlatList
                    data={visited}
                    keyExtractor={(item) => item.id}
                    renderItem={({ item }) => (
                        <Text style={{ marginBottom: 10 }}>
                            {item.name} ⭐{item.rating}
                        </Text>
                    )}
                />
            )}

            <Text style={{ marginTop: 20, fontWeight: 'bold' }}>
                Unvisited: {unvisitedCount}
            </Text>
        </View>
    );
}