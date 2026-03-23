import React, { useState } from 'react';
import { View, Text, TextInput, Alert, StyleSheet, TouchableOpacity } from 'react-native';
import * as Storage from '../storage/storage';
import { Ionicons } from '@expo/vector-icons';

export default function DetailScreen({ route, navigation }) {
    // Lấy dữ liệu place từ route params
    const { place } = route.params;

    // State cho các trường thông tin, có thể chỉnh sửa
    const [name, setName] = useState(place.name);
    const [address, setAddress] = useState(place.address);
    const [type, setType] = useState(place.type);
    const [rating, setRating] = useState(place.rating.toString()); // Rating ban đầu là số, cần chuyển sang chuỗi cho TextInput
    const [isVisited, setIsVisited] = useState(place.visited); // State mới để quản lý trạng thái đã ghé thăm

    // Hàm kiểm tra tính hợp lệ của các trường nhập liệu
    const validateInputs = () => {
        if (!name.trim() || !address.trim() || !type.trim() || isNaN(Number(rating)) || Number(rating) < 1 || Number(rating) > 5) {
            Alert.alert('Error', 'Please enter all information correctly (rating 1-5).');
            return false;
        }
        return true;
    };

    // Hàm xử lý CẬP NHẬT thông tin địa điểm
    const handleUpdateInfo = async () => {
        console.log("DetailScreen: handleUpdateInfo called.");
        if (!validateInputs()) {
            return;
        }

        const updatedPlace = {
            ...place,
            name: name.trim(),
            address: address.trim(),
            type: type.trim(),
            rating: Number(rating),
            visited: isVisited, // Giữ nguyên trạng thái visited hiện tại
        };

        try {
            const places = await Storage.getPlaces();
            const newList = places.map(p => p.id === place.id ? updatedPlace : p);
            await Storage.savePlaces(newList);

            // Cập nhật place trong route params để UI phản ánh thay đổi
            route.params.place = updatedPlace;

            Alert.alert('Success', 'Fight updated successfully!', [
                {
                    text: 'OK',
                    onPress: () => {
                        // Quay lại màn hình trước để refresh danh sách
                        navigation.goBack();
                    }
                }
            ]);
            console.log("DetailScreen: Place information updated:", updatedPlace);
        } catch (error) {
            console.error("DetailScreen: Error updating place information:", error);
            Alert.alert('Error', 'Could not update place information. Please try again.');
        }
    };

    // Hàm xử lý ĐÁNH DẤU ĐÃ GHÉ THĂM (hoặc chưa ghé thăm)
    const handleMarkAsVisited = async () => {
        console.log("DetailScreen: handleMarkAsVisited called.");
        const newVisitedStatus = !isVisited; // Đảo ngược trạng thái
        const updatedPlace = { ...place, visited: newVisitedStatus };

        try {
            const places = await Storage.getPlaces();
            const newList = places.map(p => p.id === place.id ? updatedPlace : p);
            await Storage.savePlaces(newList);
            setIsVisited(newVisitedStatus); // Cập nhật trạng thái trong UI
            Alert.alert('Success', `Place marked as ${newVisitedStatus ? 'Completed' : 'Uncompleted'}!`);
            console.log(`DetailScreen: Place marked as ${newVisitedStatus ? 'Completed' : 'uncompleted'}:`, updatedPlace);
            // Có thể quay lại màn hình Home/Visited nếu muốn, tùy logic app
            navigation.goBack(); // Quay lại để refresh danh sách
        } catch (error) {
            console.error("DetailScreen: Error marking place completed status:", error);
            Alert.alert('Error', 'Could not update completed status. Please try again.');
        }
    };

    // Hàm xử lý XÓA địa điểm
    const handleDelete = async () => {
        console.log("DetailScreen: handleDelete called.");
        Alert.alert('Confirm', 'Are you sure you want to delete this fight?', [
            { text: 'Cancel', style: 'cancel' },
            {
                text: 'Delete',
                style: 'destructive',
                onPress: async () => {
                    try {
                        const places = await Storage.getPlaces();
                        const newList = places.filter(p => p.id !== place.id);
                        await Storage.savePlaces(newList);
                        Alert.alert('Success', 'fight deleted successfully!');
                        console.log("DetailScreen: Place deleted with ID:", place.id);
                        navigation.goBack(); // Quay lại màn hình trước đó sau khi xóa
                    } catch (error) {
                        console.error("DetailScreen: Error deleting place:", error);
                        Alert.alert('Error', 'Could not delete place. Please try again.');
                    }
                },
            },
        ]);
    };

    return (
        <View style={styles.container}>
            <Text style={styles.label}>Fight Edit </Text>

            <Text style={styles.label}>ID (readonly)</Text>
            <TextInput value={place.id} editable={false} selectTextOnFocus={false} style={[styles.input, { color: "#aaa", backgroundColor: "#f3f3f3" }]} />
            <Text style={styles.label}>Place Name *</Text>
            <TextInput value={name} onChangeText={setName} style={styles.input} />
            <Text style={styles.label}>Address *</Text>
            <TextInput value={address} onChangeText={setAddress} style={styles.input} />
            <Text style={styles.label}>Type *</Text>
            <TextInput value={type} onChangeText={setType} style={styles.input} />
            <Text style={styles.label}>Rating (1-5) *</Text>
            <TextInput value={rating} onChangeText={setRating} keyboardType="numeric" style={styles.input} maxLength={1} />
            <Text style={styles.label}>Completed Status:</Text>
            <Text style={styles.statusText}>{isVisited ? '✅ Completed' : '❌ Not Completed'}</Text>


            {/* KHỐI NÚT CHỨC NĂNG - NÚT UPDATE LỚN HƠN */}
            <View style={styles.updateButtonContainer}>
                <TouchableOpacity style={styles.updateBtn} onPress={handleUpdateInfo}>
                    <Ionicons name="save" size={24} color="#fff" />
                    <Text style={styles.updateButtonText}>Update</Text>
                </TouchableOpacity>
            </View>

            {/* KHỐI NÚT CHỨC NĂNG KHÁC TRÊN CÙNG MỘT HÀNG */}
            <View style={styles.buttonRow}>
                <TouchableOpacity style={styles.actionBtn} onPress={handleMarkAsVisited}>
                    <Ionicons name={isVisited ? "remove-circle-outline" : "checkmark-circle-outline"} size={20} color="#fff" />
                    <Text style={styles.buttonText}>{isVisited ? 'Mark Uncompleted' : 'Mark'}</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.deleteBtn} onPress={handleDelete}>
                    <Ionicons name="trash-outline" size={20} color="#fff" />
                    <Text style={styles.buttonText}>Delete</Text>
                </TouchableOpacity>
            </View>

            <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
                <Ionicons name="arrow-back" size={22} color="#fff" />
                <Text style={{ color: "#fff", marginLeft: 6, fontSize: 16 }}>Back</Text>
            </TouchableOpacity>

        </View>
    );
}

const styles = StyleSheet.create({
    container: { padding: 24, flex: 1, backgroundColor: '#fff' },
    input: { borderWidth: 1, borderColor: "#ddd", borderRadius: 8, padding: 10, marginBottom: 12, fontSize: 16, backgroundColor: "#fff" },
    label: { fontWeight: 'bold', marginBottom: 2, color: "#222" },
    statusText: { fontSize: 16, marginBottom: 12, color: "#444", fontWeight: 'bold' },
    backBtn: { flexDirection: "row", backgroundColor: "#777", borderRadius: 10, alignItems: "center", padding: 14, justifyContent: "center", marginTop: 20, elevation: 3, shadowColor: "#000", shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.25, shadowRadius: 3.84 },

    // Styles cho nút Update lớn
    updateButtonContainer: {
        marginTop: 20,
        marginBottom: 10,
    },
    updateBtn: {
        flexDirection: "row",
        backgroundColor: "#4CAF50", // Màu xanh lá cho nút update
        borderRadius: 12,
        alignItems: "center",
        justifyContent: "center",
        padding: 16,
        elevation: 4,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.3,
        shadowRadius: 4
    },
    updateButtonText: {
        color: "#fff",
        marginLeft: 8,
        fontSize: 18,
        fontWeight: 'bold',
    },
    // Styles mới cho hàng nút
    buttonRow: {
        flexDirection: 'row',
        justifyContent: 'space-between', // Phân bố đều các nút
        marginTop: 10,
        marginBottom: 10,
    },
    actionBtn: {
        flex: 1, // Để các nút chiếm không gian bằng nhau
        flexDirection: "row",
        backgroundColor: "#ff6347",
        borderRadius: 10,
        alignItems: "center",
        justifyContent: "center", // Canh giữa nội dung nút
        padding: 12, // Giảm padding một chút để vừa 3 nút
        marginHorizontal: 4, // Khoảng cách giữa các nút
        elevation: 3,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 3.84
    },
    deleteBtn: {
        flex: 1, // Để các nút chiếm không gian bằng nhau
        flexDirection: "row",
        backgroundColor: "#e53935", // Màu đỏ cho nút xóa
        borderRadius: 10,
        alignItems: "center",
        justifyContent: "center",
        padding: 12,
        marginHorizontal: 4,
        elevation: 3,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 3.84
    },
    buttonText: {
        color: "#fff",
        marginLeft: 6,
        fontSize: 14, // Kích thước chữ nhỏ hơn để vừa 3 nút
        fontWeight: 'bold',
        textAlign: 'center' // Đảm bảo text căn giữa nếu nó dài
    }
});