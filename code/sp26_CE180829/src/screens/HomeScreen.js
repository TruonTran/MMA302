import React, { useEffect, useState, useCallback } from 'react';
import { View, Text, FlatList, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { useIsFocused } from '@react-navigation/native';
import * as Storage from '../storage/storage';
import { Ionicons } from '@expo/vector-icons';
// Đã xóa: import AsyncStorage from '@react-native-async-storage/async-storage';

export default function HomeScreen({ navigation }) {
    const [places, setPlaces] = useState([]);
    const isFocused = useIsFocused();

    const loadPlaces = useCallback(async () => {
        try {
            console.log("HomeScreen: loadPlaces called (screen is focused).");
            const data = await Storage.getPlaces();
            // Đã thay đổi: Hiển thị TẤT CẢ các địa điểm, không lọc nữa
            setPlaces(data);
            console.log("HomeScreen: All places updated:", data);
        } catch (error) {
            console.error("HomeScreen: Error loading places:", error);
        }
    }, []);

    useEffect(() => {
        if (isFocused) {
            loadPlaces();
        }
    }, [isFocused, loadPlaces]);

    // Đã xóa: Hàm clearAllData và Alert

    const renderPlace = ({ item }) => {
        const handleLongPress = () => {
            // Long press để mở màn hình Detail để edit
            navigation.navigate('Detail', { place: item });
        };

        return (
            // Thêm styles để phân biệt địa điểm đã đi/chưa đi
            <TouchableOpacity
                style={[styles.item, item.visited ? styles.itemVisited : styles.itemUnvisited]}
                onPress={() => navigation.navigate('Detail', { place: item })}
                onLongPress={handleLongPress}
            >
                <Ionicons
                    name={item.visited ? "airplane-outline" : "airplane-outline"}
                    size={28}
                    color={item.visited ? "#28a745" : "#3b0bab"} // Màu xanh cho đã đi, cam cho chưa đi
                    style={{ marginRight: 10 }}
                />
                <View style={{ flex: 1 }}>
                    <Text style={styles.name}>{item.name}</Text>
                    <Text style={styles.type}>{item.type}</Text>
                    <Text style={styles.rating}>Rating: {item.rating} ⭐</Text>
                    <Text style={item.visited ? styles.statusVisited : styles.statusUnvisited}>
                        {item.visited ? 'Complete ✅' : 'Not Complete ❌'}
                    </Text>
                    <Text style={styles.hintText}>Long press to edit</Text>
                </View>
                <Ionicons name="chevron-forward" size={20} color="#999" />
            </TouchableOpacity>
        );
    };

    return (
        <View style={styles.container}>
            <Image source={require('../../assets/images/banner.png')} style={styles.banner} />
            {places.length === 0 ? (
                <Text style={styles.emptyText}>No favorite fights yet Press "add filght" to create one!</Text>
            ) : (
                <FlatList
                    data={places}
                    keyExtractor={(item) => item.id}
                    renderItem={renderPlace}
                    contentContainerStyle={{ paddingBottom: 80 }}
                />
            )}

            {/* Đã xóa: Nút Clear Data tạm thời */}

            <TouchableOpacity style={styles.fab} onPress={() => navigation.navigate('Add')}>
                <Ionicons name="add" size={32} color="#fff" />
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#fff' },
    banner: {
        width: '100%',
        height: 190, // Tăng chiều cao lên một chút để có thêm không gian nếu hình ảnh gốc cao
        resizeMode: 'cover',

        marginBottom: 10,
    },
    item: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 14,
        marginHorizontal: 10,
        marginTop: 10,
        backgroundColor: '#f7f7f7',
        borderRadius: 14,
        shadowColor: "#333",
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 2
    },
    // Styles mới để phân biệt đã đi/chưa đi
    itemVisited: {
        borderWidth: 1,
    },
    itemUnvisited: {
        backgroundColor: '#f9f9f9', // Nền nhạt hơn cho chưa đi
        borderColor: '#3b0bab',
        borderWidth: 1,
    },
    name: { fontWeight: "bold", fontSize: 16, color: "#222" },
    type: { color: "#666", fontSize: 13 },
    rating: { color: "#3b0bab", marginTop: 4, fontWeight: "bold" },
    // Styles mới cho trạng thái
    statusVisited: {
        color: '#28a745', // Màu xanh lá cho đã đi
        fontSize: 12,
        fontWeight: 'bold',
        marginTop: 4,
    },
    statusUnvisited: {
        color: '#3b0bab', // Màu cam/đỏ cho chưa đi
        fontSize: 12,
        fontWeight: 'bold',
        marginTop: 4,
    },
    hintText: {
        color: '#999',
        fontSize: 10,
        fontStyle: 'italic',
        marginTop: 2,
    },
    fab: { position: 'absolute', right: 24, bottom: 24, backgroundColor: '#3b0bab', borderRadius: 30, width: 60, height: 60, alignItems: 'center', justifyContent: 'center', elevation: 5, shadowColor: "#000", shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.25, shadowRadius: 3.84 },
    emptyText: { textAlign: 'center', marginTop: 40, color: "#666", fontSize: 16 }
});