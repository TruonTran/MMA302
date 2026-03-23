import { View, Text, FlatList, TouchableOpacity, Alert } from 'react-native';
import { useState, useCallback } from 'react';
import { getTasks, saveTasks } from '../storage/taskStorage';
import { useFocusEffect } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';


export default function CompletedTasksScreen() {
    // State để lưu danh sách task đã hoàn thành
    const [tasks, setTasks] = useState([]);
    // Hàm để tải danh sách task đã hoàn thành từ storage
    const load = async () => {
        // Lấy tất cả task, sau đó lọc ra những task đã hoàn thành (completed: true) và cập nhật state
        const data = await getTasks();
        // Cập nhật state tasks chỉ với những task đã hoàn thành
        setTasks(data.filter(t => t.completed));
    };

    // Sử dụng useFocusEffect để tự động tải lại danh sách mỗi khi màn hình được focus (hiển thị)
    useFocusEffect(
        // useCallback để đảm bảo hàm load không bị tạo lại mỗi lần render, chỉ khi component mount hoặc unmount
        useCallback(() => {
            // Khi màn hình được focus, gọi hàm load để lấy danh sách task đã hoàn thành
            load();
        }, [])
    );

    // Hàm để hoàn tác việc đánh dấu hoàn thành một task (đặt completed về false)
    const undo = async (id) => {
        // Lấy tất cả task, sau đó cập nhật task có id trùng với id được truyền vào để đặt completed về false
        const all = await getTasks();
        // Cập nhật task có id trùng với id được truyền vào, nếu trùng thì tạo một object mới với completed: false, ngược lại giữ nguyên
        const updated = all.map(t =>
            t.id === id ? { ...t, completed: false } : t
        );
        // Lưu lại danh sách task đã cập nhật vào storage
        await saveTasks(updated);
        // Tải lại danh sách task đã hoàn thành để cập nhật giao diện
        load();
    };

    // Hàm để xóa một task khỏi danh sách hoàn thành
    const remove = async (id) => {
        // Hiển thị một Alert để xác nhận việc xóa task, nếu người dùng chọn "Delete" thì sẽ thực hiện xóa task 
        Alert.alert(
            'Delete task',
            'Are you sure?',
            [
                // Nếu người dùng chọn "Cancel", Alert sẽ đóng lại và không làm gì
                { text: 'Cancel', style: 'cancel' },
                // Nếu người dùng chọn "Delete", sẽ thực hiện xóa task khỏi storage và tải lại danh sách
                {
                    text: 'Delete',
                    // Hàm onPress sẽ được gọi khi người dùng xác nhận xóa, nó sẽ lấy tất cả task, lọc ra những task có id khác với id được truyền vào (tức là xóa task có id đó), sau đó lưu lại danh sách đã cập nhật và tải lại danh sách hoàn thành
                    onPress: async () => {
                        const all = await getTasks();
                        const updated = all.filter(t => t.id !== id);
                        await saveTasks(updated);
                        load();
                    }
                }
            ]
        );
    };

    return (
        // Giao diện chính của màn hình hiển thị danh sách task đã hoàn thành
        <FlatList
            // Dữ liệu cho FlatList là danh sách task đã hoàn thành được lưu trong state tasks
            data={tasks}
            // keyExtractor để xác định key cho mỗi item trong danh sách, ở đây sử dụng id của task làm key
            keyExtractor={item => item.id}
            // renderItem để xác định cách hiển thị mỗi item trong danh sách, ở đây sẽ hiển thị thông tin task và các icon để hoàn tác hoặc xóa task
            renderItem={({ item }) => (
                // Mỗi item sẽ được hiển thị trong một View với kiểu dáng như một card, có thông tin task ở bên trái và các icon hành động ở bên phải
                <View
                    style={{
                        backgroundColor: '#fff',
                        padding: 15,
                        marginHorizontal: 10,
                        marginVertical: 6,
                        borderRadius: 8,
                        elevation: 2,
                        flexDirection: 'row',
                        justifyContent: 'space-between',
                        alignItems: 'center'
                    }}
                >
                    {/* LEFT: TASK INFO */}
                    <Text
                        style={{
                            fontWeight: '600',
                            fontSize: 16,
                            textDecorationLine: 'line-through',
                            color: '#888'
                        }}
                    >
                        {item.title}
                    </Text>

                    {/* RIGHT: ACTION ICONS */}
                    <View style={{ flexDirection: 'row', gap: 20 }}>
                        {/* UNDO ICON */}
                        <TouchableOpacity onPress={() => undo(item.id)}>
                            <Ionicons
                                name="arrow-undo"
                                size={22}
                                color="#2196F3"
                            />
                        </TouchableOpacity>

                        {/* DELETE ICON */}
                        <TouchableOpacity onPress={() => remove(item.id)}>
                            <Ionicons
                                name="trash"
                                size={22}
                                color="red"
                            />
                        </TouchableOpacity>
                    </View>
                </View>
            )}

        />
    );
}
