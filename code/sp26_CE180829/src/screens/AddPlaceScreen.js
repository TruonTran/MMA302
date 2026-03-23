import React, { useState } from 'react';
import { View, TextInput, Alert, StyleSheet, TouchableOpacity, Text } from 'react-native';
import * as Storage from '../storage/storage';
// import { v4 as uuidv4 } from 'uuid'; // <-- XÓA DÒNG NÀY
import { Ionicons } from '@expo/vector-icons';

// Hàm tạo ID đơn giản, độc lập
const generateUniqueId = () => {
    return Date.now().toString(36) + Math.random().toString(36).substr(2, 9);
};

export default function AddPlaceScreen({ navigation }) {
    const [name, setName] = useState('');
    const [address, setAddress] = useState('');
    const [type, setType] = useState('');
    const [rating, setRating] = useState('');

    const validate = () => {
        // Giữ các console.log kiểm tra validation như bạn đã có để đảm bảo mọi thứ vẫn đúng
        if (!name.trim() || !address.trim() || !type.trim() || !rating.trim()) {
            console.log("Validation: One or more fields are empty after trim. Returning false.");
            return false;
        }

        const r = Number(rating);
        console.log("Validation: Converted rating '", rating, "' to number:", r);
        if (!isNaN(r) && r >= 1 && r <= 5) {
            console.log("Validation: All checks passed. Returning true.");
            return true;
        } else {
            console.log("Validation: Rating check failed. Returning false.");
            return false;
        }
    };

    const handleSave = async () => {
        console.log("AddPlaceScreen: handleSave called.");
        if (!validate()) {
            console.log("AddPlaceScreen: Validation failed, showing alert and returning.");
            Alert.alert('Error', 'Please enter all information correctly (rating 1-5).');
            return;
        }
        console.log("AddPlaceScreen: Validation passed. Proceeding to create newPlace.");

        const newPlace = {
            id: generateUniqueId(), // <-- DÙNG HÀM TẠO ID MỚI Ở ĐÂY
            name: name.trim(),
            address: address.trim(),
            type: type.trim(),
            visited: false,
            rating: Number(rating), // <-- ĐÃ ĐƯA VỀ LẠI NUMBER(RATING)
        };
        console.log("AddPlaceScreen: New place created:", newPlace);

        try {
            const places = await Storage.getPlaces();
            console.log("AddPlaceScreen: Current places from storage:", places);
            const newList = [...places, newPlace];
            console.log("AddPlaceScreen: New list to save:", newList);
            await Storage.savePlaces(newList);
            Alert.alert('Success', 'Fight add success!');
            console.log("AddPlaceScreen: Place saved successfully, navigating back.");
            navigation.goBack();
        } catch (error) {
            console.error("AddPlaceScreen: Error saving new place:", error);
            Alert.alert('Error', 'Could not save place. Please try again.');
        }
    };

    return (
        <View style={styles.container}>
            <Text style={styles.label}>Add new fight</Text>

            <Text style={styles.label}>Fight Name *</Text>
            <TextInput placeholder="Name" value={name} onChangeText={setName} style={styles.input} />
            <Text style={styles.label}>Route Address *</Text>
            <TextInput placeholder="Address" value={address} onChangeText={setAddress} style={styles.input} />
            <Text style={styles.label}>Airline Type *</Text>
            <TextInput placeholder="Type" value={type} onChangeText={setType} style={styles.input} />
            <Text style={styles.label}>Rating (1-5) *</Text>
            <TextInput
                placeholder="Rating (1-5)"
                keyboardType="numeric"
                value={rating}
                onChangeText={setRating}
                style={styles.input}
                maxLength={1}
            />
            <TouchableOpacity style={styles.saveBtn} onPress={handleSave}>
                <Ionicons name="save" size={20} color="#fff" />
                <Text style={{ color: "#fff", marginLeft: 6, fontSize: 16 }}>Save</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
                <Ionicons name="arrow-back" size={22} color="#fff" />
                <Text style={{ color: "#fff", marginLeft: 6, fontSize: 16 }}>Back</Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { padding: 24, flex: 1, backgroundColor: '#fff' },
    input: { borderWidth: 1, borderColor: "#ddd", borderRadius: 8, padding: 10, marginBottom: 12, fontSize: 16 },
    label: { fontWeight: 'bold', marginBottom: 2, color: "#222" },
    saveBtn: { flexDirection: "row", backgroundColor: "#3b0bab", borderRadius: 10, alignItems: "center", padding: 14, justifyContent: "center", marginTop: 20, elevation: 3, shadowColor: "#000", shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.25, shadowRadius: 3.84 },
    backBtn: { flexDirection: "row", backgroundColor: "#777", borderRadius: 10, alignItems: "center", padding: 14, justifyContent: "center", marginTop: 20, elevation: 3, shadowColor: "#000", shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.25, shadowRadius: 3.84 },
});