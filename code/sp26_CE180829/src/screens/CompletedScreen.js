import React, { useEffect, useState, useCallback } from 'react';
import { View, Text, FlatList, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { useIsFocused } from '@react-navigation/native';
import * as Storage from '../storage/storage';
import { Ionicons } from '@expo/vector-icons';

export default function VisitedScreen({ navigation }) {
    const [places, setPlaces] = useState([]);
    const isFocused = useIsFocused();

    const loadVisitedPlaces = useCallback(async () => {
        try {
            console.log("VisitedScreen: loadVisitedPlaces called.");
            const data = await Storage.getPlaces();
            // Lọc ra các địa điểm ĐÃ GHÉ THĂM
            const visitedPlaces = data.filter(p => p.visited);
            setPlaces(visitedPlaces);
            console.log("VisitedScreen: Visited places updated:", visitedPlaces);
        } catch (error) {
            console.error("VisitedScreen: Error loading visited places:", error);
        }
    }, []);

    useEffect(() => {
        if (isFocused) {
            loadVisitedPlaces();
        }
    }, [isFocused, loadVisitedPlaces]);

    // Tính toán tổng số địa điểm CHƯA GHÉ THĂM (từ TẤT CẢ các địa điểm)
    const [totalUnvisited, setTotalUnvisited] = useState(0);

    const countUnvisitedPlaces = useCallback(async () => {
        try {
            const allData = await Storage.getPlaces();
            const unvisitedCount = allData.filter(p => !p.visited).length;
            setTotalUnvisited(unvisitedCount);
            console.log("VisitedScreen: Total unvisited places:", unvisitedCount);
        } catch (error) {
            console.error("VisitedScreen: Error counting unvisited places:", error);
        }
    }, []);

    useEffect(() => {
        if (isFocused) {
            countUnvisitedPlaces(); // Cập nhật số lượng chưa ghé thăm mỗi khi màn hình được focus
        }
    }, [isFocused, countUnvisitedPlaces]);


    const renderPlace = ({ item }) => (
        <TouchableOpacity
            style={styles.item}
            onPress={() => navigation.navigate('Detail', { place: item })}
        >
            <Ionicons name="checkmark-circle" size={28} color="#cfc541" style={{ marginRight: 10 }} />
            <View style={{ flex: 1 }}>
                <Text style={styles.name}>{item.name}</Text>
                <Text style={styles.type}>{item.type}</Text>
                <Text style={styles.rating}>Rating: {item.rating} ⭐</Text>
                <Text style={styles.statusVisited}>Complete ✅</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color="#999" />
        </TouchableOpacity>
    );

    return (
        <View style={styles.container}>
            <Image source={require('../../assets/images/banner.png')} style={styles.banner} />
            <Text style={styles.label}>Completed Fight </Text>

            {places.length === 0 ? (
                <Text style={styles.emptyText}>No completed places yet!</Text>
            ) : (
                <FlatList
                    data={places}
                    keyExtractor={(item) => item.id}
                    renderItem={renderPlace}
                    contentContainerStyle={{ paddingBottom: 80 }}
                />
            )}

            {/* View cho Total Unvisited - Đặt ở cuối cùng */}
            <View style={styles.bottomBar}>
                <Text style={styles.unvisitedText}>
                    Summary: {totalUnvisited}
                </Text>
            </View>

        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        paddingTop: 24 // Khoảng trống trên cùng
    },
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
        borderWidth: 1,
        borderRadius: 14,
        shadowColor: "#333",
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 2
    },
    name: { fontWeight: "bold", fontSize: 16, color: "#222" },
    type: { color: "#666", fontSize: 13 },
    rating: { color: "#ff6347", marginTop: 4, fontWeight: "bold" },
    statusVisited: {
        color: '#28a745',
        fontSize: 12,
        fontWeight: 'bold',
        marginTop: 4,
    },
    // Đã bỏ: Styles cho FAB (nút Add)
    emptyText: {
        textAlign: 'center',
        marginTop: 40,
        color: "#666",
        fontSize: 16
    },
    bottomBar: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        backgroundColor: '#f8f8f8',
        padding: 15,
        alignItems: 'center',
        justifyContent: 'center',
        borderTopWidth: 1,
        borderColor: '#eee',
        elevation: 8,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: -2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
    },
    unvisitedText: {
        fontSize: 16,
        fontWeight: 'bold',
        color: 'green',
    },
});