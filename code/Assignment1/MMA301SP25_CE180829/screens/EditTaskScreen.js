import {
    View,
    Text,
    TextInput,
    StyleSheet,
    TouchableOpacity,
    Alert,
    Switch
} from 'react-native';
import { useState } from 'react';
import { getTasks, saveTasks } from '../storage/taskStorage';

export default function EditTaskScreen({ route, navigation }) {
    // Lấy thông tin task được truyền từ màn hình trước đó thông qua route.params
    const { task } = route.params;

    // Khởi tạo state cho các trường thông tin của task, ban đầu được gán giá trị từ task đã nhận
    const [title, setTitle] = useState(task.title);
    const [description, setDescription] = useState(task.description);
    const [dueDate, setDueDate] = useState(task.dueDate);
    const [priority, setPriority] = useState(task.priority);
    const [completed, setCompleted] = useState(task.completed);

    // Hàm để xử lý khi người dùng nhấn nút SAVE, sẽ kiểm tra thông tin nhập vào, cập nhật task trong storage và
    const handleSave = async () => {
        // Nếu có ô nào chưa nhập thì báo lỗi
        if (!title || !description || !dueDate || !priority) {
            Alert.alert('Error', 'Please fill in all fields');
            return;
        }
        // Lấy tất cả task hiện tại, tìm task có id trùng với task đang chỉnh sửa và cập nhật thông tin mới, sau đó lưu lại
        const tasks = await getTasks();
        // Tạo một mảng mới updatedTasks bằng cách duyệt qua tất cả task, nếu id của task trùng với id của task đang chỉnh sửa thì tạo một object mới với thông tin đã cập nhật, ngược lại giữ nguyên task đó
        const updatedTasks = tasks.map(t =>
            t.id === task.id
                ? {
                    ...t,
                    title,
                    description,
                    dueDate,
                    priority,
                    completed
                }
                : t
        );
        // Lưu lại danh sách task đã cập nhật vào storage
        await saveTasks(updatedTasks);
        // Hiển thị thông báo thành công và quay lại màn hình trước đó
        Alert.alert('Success', 'Task updated successfully!', [
            { text: 'OK', onPress: () => navigation.goBack() }
        ]);
    };

    return (
        // Giao diện form chỉnh sửa thông tin của task, các trường thông tin được hiển thị với giá trị ban đầu là thông tin của task đã nhận, người dùng có thể chỉnh sửa và nhấn SAVE để lưu lại
        <View style={styles.container}>
            {/* TITLE */}
            <Text style={styles.label}>Title</Text>
            <TextInput
                style={styles.input}
                value={title}
                onChangeText={setTitle}
            />

            {/* DESCRIPTION */}
            <Text style={styles.label}>Description</Text>
            <TextInput
                style={[styles.input, styles.textArea]}
                value={description}
                onChangeText={setDescription}
                multiline
            />

            {/* DUE DATE */}
            <Text style={styles.label}>Due Date (YYYY-MM-DD)</Text>
            <TextInput
                style={styles.input}
                value={dueDate}
                onChangeText={setDueDate}
            />

            {/* PRIORITY */}
            <Text style={styles.label}>Priority</Text>
            <View style={styles.priorityRow}>
                {['High', 'Medium', 'Low'].map(item => (
                    <TouchableOpacity
                        key={item}
                        style={[
                            styles.priorityBtn,
                            priority === item && styles.priorityActive
                        ]}
                        onPress={() => setPriority(item)}
                    >
                        <Text
                            style={[
                                styles.priorityText,
                                priority === item && styles.priorityTextActive
                            ]}
                        >
                            {item}
                        </Text>
                    </TouchableOpacity>
                ))}
            </View>

            {/* COMPLETED */}
            {/* Hiển thị một Switch để cho phép người dùng đánh dấu task đã hoàn thành hay chưa, giá trị của Switch được liên kết với state completed, khi người dùng thay đổi trạng thái của Switch sẽ cập nhật state completed */}
            <View style={styles.switchRow}>
                <Text style={styles.label}>Completed</Text>
                <Switch value={completed} onValueChange={setCompleted} />
            </View>

            {/* SAVE */}
            {/* Nút SAVE để lưu lại thông tin đã chỉnh sửa, khi nhấn sẽ gọi hàm handleSave để xử lý việc lưu thông tin vào storage và hiển thị thông báo thành công */}
            <TouchableOpacity style={styles.saveBtn} onPress={handleSave}>
                <Text style={styles.saveText}>SAVE</Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 15,
        backgroundColor: '#fff'
    },
    label: {
        fontWeight: '600',
        marginTop: 10,
        marginBottom: 5
    },
    input: {
        borderWidth: 1,
        borderColor: '#ccc',
        padding: 10,
        borderRadius: 4
    },
    textArea: {
        height: 80
    },
    priorityRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginVertical: 10
    },
    priorityBtn: {
        flex: 1,
        padding: 10,
        marginHorizontal: 5,
        borderWidth: 1,
        borderColor: '#2196F3',
        borderRadius: 4,
        alignItems: 'center'
    },
    priorityActive: {
        backgroundColor: '#2196F3'
    },
    priorityText: {
        color: '#2196F3',
        fontWeight: '600'
    },
    priorityTextActive: {
        color: '#fff'
    },
    switchRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginVertical: 15
    },
    saveBtn: {
        backgroundColor: '#2196F3',
        padding: 15,
        alignItems: 'center',
        borderRadius: 4
    },
    saveText: {
        color: '#fff',
        fontWeight: 'bold'
    }
});
