import React, { useState } from 'react';
import { View, TextInput, Alert, Text, TouchableOpacity, StyleSheet } from 'react-native';
import * as Storage from '../storage/storage';

export default function DetailScreen({ route, navigation }) {
    const { place } = route.params;

    const [name, setName] = useState(place.name);
    const [location, setLocation] = useState(place.location);
    const [type, setType] = useState(place.type);
    const [rating, setRating] = useState(String(place.rating));

    // UPDATE
    const update = async () => {
        if (!name.trim() || !location.trim() || !type.trim() || rating < 1 || rating > 5) {
            Alert.alert("Error", "Invalid input (rating 1-5)");
            return;
        }

        const data = await Storage.getPlaces();
        const updated = data.map(p =>
            p.id === place.id
                ? { ...p, name, location, type, rating: Number(rating) }
                : p
        );

        await Storage.savePlaces(updated);
        Alert.alert("Updated!");
        navigation.goBack();
    };

    // TOGGLE VISITED
    const toggleVisited = async () => {
        const data = await Storage.getPlaces();
        const updated = data.map(p =>
            p.id === place.id
                ? { ...p, visited: !p.visited }
                : p
        );

        await Storage.savePlaces(updated);
        Alert.alert("Status changed!");
        navigation.goBack();
    };

    // DELETE
    const deleteItem = () => {
        Alert.alert("Confirm", "Delete this place?", [
            { text: "Cancel" },
            {
                text: "Delete",
                onPress: async () => {
                    const data = await Storage.getPlaces();
                    const filtered = data.filter(p => p.id !== place.id);
                    await Storage.savePlaces(filtered);
                    navigation.goBack();
                }
            }
        ]);
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Edit Destination</Text>

            <TextInput style={styles.input} value={name} onChangeText={setName} placeholder="Name" />
            <TextInput style={styles.input} value={location} onChangeText={setLocation} placeholder="Location" />
            <TextInput style={styles.input} value={type} onChangeText={setType} placeholder="Type" />
            <TextInput
                style={styles.input}
                value={rating}
                onChangeText={setRating}
                placeholder="Rating 1-5"
                keyboardType="numeric"
            />

            {/* 3 BUTTON NGANG HÀNG */}
            <View style={styles.row}>
                <TouchableOpacity style={styles.btnUpdate} onPress={update}>
                    <Text style={styles.btnText}>Update</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.btnToggle} onPress={toggleVisited}>
                    <Text style={styles.btnText}>
                        {place.visited ? "Unvisit" : "Visit"}
                    </Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.btnDelete} onPress={deleteItem}>
                    <Text style={styles.btnText}>Delete</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, padding: 20 },
    title: { fontSize: 20, fontWeight: 'bold', marginBottom: 10 },
    input: {
        borderWidth: 1,
        borderColor: "#ccc",
        borderRadius: 8,
        padding: 10,
        marginBottom: 10
    },
    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: 20
    },
    btnUpdate: {
        backgroundColor: '#007bff',
        padding: 10,
        borderRadius: 8
    },
    btnToggle: {
        backgroundColor: '#28a745',
        padding: 10,
        borderRadius: 8
    },
    btnDelete: {
        backgroundColor: '#dc3545',
        padding: 10,
        borderRadius: 8
    },
    btnText: { color: '#fff', fontWeight: 'bold' }
});