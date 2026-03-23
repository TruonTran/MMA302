import { View, Text, FlatList, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { useState, useCallback } from 'react';
import { getTasks, saveTasks } from '../storage/taskStorage';
import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect } from '@react-navigation/native';

export default function TaskListScreen({ navigation }) {
    // State để lưu danh sách task chưa hoàn thành
    const [tasks, setTasks] = useState([]);
    // Hàm để tải danh sách task chưa hoàn thành từ storage
    const loadTasks = async () => {
        const data = await getTasks();
        // Cập nhật state tasks chỉ với những task chưa hoàn thành (completed: false)
        setTasks(data.filter(t => !t.completed));
    };
    // Sử dụng useFocusEffect để tự động tải lại danh sách mỗi khi màn hình được focus (hiển thị)
    useFocusEffect(
        useCallback(() => {
            loadTasks();
        }, [])
    );
    // Hàm để đánh dấu một task là đã hoàn thành (đặt completed về true)
    const completeTask = async (id) => {
        const all = await getTasks();
        const updated = all.map(t =>
            t.id === id ? { ...t, completed: true } : t
        );
        await saveTasks(updated);
        loadTasks();
    };

    return (
        <View style={styles.container}>
            {/* Hiển thị một banner ở phía trên của màn hình, sử dụng một hình ảnh có sẵn trong thư mục assets, với style để điều chỉnh kích thước phù hợp */}
            <Image source={require('../assets/banner.png')} style={styles.banner} />

            <FlatList
                data={tasks}
                keyExtractor={item => item.id}
                renderItem={({ item }) => (
                    <TouchableOpacity style={styles.item}>
                        <View>
                            <Text style={styles.title}>{item.title}</Text>
                            <Text>{item.dueDate}</Text>
                            <Text>{item.priority}</Text>
                        </View>

                        <View style={styles.actions}>
                            <Ionicons
                                name="pencil"
                                size={20}
                                color="blue"
                                // Khi nhấn vào icon chỉnh sửa, sẽ điều hướng người dùng đến màn hình EditTask và truyền thông tin của task đó qua route params
                                onPress={() =>
                                    navigation.navigate('EditTask', { task: item })
                                }
                            />
                            <Ionicons
                                name="checkmark"
                                size={22}
                                color="green"
                                // Khi nhấn vào icon đánh dấu hoàn thành, sẽ gọi hàm completeTask để cập nhật trạng thái của task đó trong storage và tải lại danh sách task chưa hoàn thành
                                onPress={() => completeTask(item.id)}
                            />
                        </View>
                    </TouchableOpacity>
                )}
            />

            <TouchableOpacity
                style={styles.addBtn}
                onPress={() => navigation.navigate('AddTask')}
            >
                <Text style={{ color: '#fff' }}>ADD TASK</Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1 },
    banner: { width: '100%', height: 120 },
    item: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        padding: 12,
        borderBottomWidth: 1,
        borderColor: '#ddd'
    },
    title: { fontWeight: 'bold' },
    actions: { flexDirection: 'row', gap: 15 },
    addBtn: {
        backgroundColor: '#2196F3',
        padding: 15,
        alignItems: 'center'
    }
});
