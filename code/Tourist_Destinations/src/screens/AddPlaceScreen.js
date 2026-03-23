import React, { useState } from 'react';
import { View, TextInput, Button, Alert } from 'react-native';
import * as Storage from '../storage/storage';

const generateUniqueId = () => Date.now().toString();

export default function AddPlaceScreen({ navigation }) {
    const [name, setName] = useState('');
    const [location, setLocation] = useState('');
    const [type, setType] = useState('');
    const [rating, setRating] = useState('');

    const handleSave = async () => {
        if (!name || !location || !type || rating < 1 || rating > 5) {
            Alert.alert("Invalid input");
            return;
        }

        const newPlace = {
            id: generateUniqueId(),
            name,
            location,
            type,
            visited: false,
            rating: Number(rating),
        };

        const places = await Storage.getPlaces();
        await Storage.savePlaces([...places, newPlace]);

        Alert.alert("Added!");
        navigation.goBack();
    };

    return (
        <View>
            <TextInput placeholder="Name" onChangeText={setName} />
            <TextInput placeholder="Location" onChangeText={setLocation} />
            <TextInput placeholder="Type" onChangeText={setType} />
            <TextInput placeholder="Rating 1-5" onChangeText={setRating} keyboardType="numeric" />
            <Button title="Save" onPress={handleSave} />
        </View>
    );
}