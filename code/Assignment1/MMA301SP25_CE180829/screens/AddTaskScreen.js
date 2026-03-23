import {
    View,
    Text,
    TextInput,
    StyleSheet,
    TouchableOpacity,
    Alert
} from 'react-native';
import { useState } from 'react';
import { getTasks, saveTasks } from '../storage/taskStorage';

export default function AddTaskScreen({ navigation }) {
    const [title, setTitle] = useState('');
    const [desc, setDesc] = useState('');
    const [date, setDate] = useState('');
    const [priority, setPriority] = useState('');

    // Nếu điền thiếu thông tin sẽ hiện ra báo lỗi
    const save = async () => {
        // Nếu có ô nào chưa nhập thì báo lỗi
        if (!title || !desc || !date || !priority) {
            Alert.alert('Error', 'Please fill in all fields');
            return;
        }
        // Lấy tất cả task hiện tại, thêm task mới vào rồi lưu lại
        const tasks = await getTasks();
        // Tạo task mới với id là timestamp để đảm bảo duy nhất
        tasks.push({
            id: Date.now().toString(),
            title,
            description: desc,
            dueDate: date,
            priority,
            completed: false
        });
        // Lưu lại danh sách task đã cập nhật
        await saveTasks(tasks);
        // Hiện thông báo thành công và quay lại màn hình trước đó
        Alert.alert('Success', 'Task added successfully!', [
            { text: 'OK', onPress: () => navigation.goBack() }
        ]);
    };

    return (
        // Giao diện form nhập thông tin task mới
        <View style={styles.container}>
            {/* TITLE */}
            <Text style={styles.label}>Title</Text>
            {/* TextInput để nhập tiêu đề task, cập nhật state title khi thay đổi */}
            <TextInput
                style={styles.input}
                placeholder="Title"
                onChangeText={setTitle}
            />

            {/* DESCRIPTION */}
            <Text style={styles.label}>Description</Text>
            {/* TextInput multiline để nhập mô tả task, cập nhật state desc khi thay đổi */}
            <TextInput
                style={[styles.input, styles.textArea]}
                placeholder="Description"
                multiline
                onChangeText={setDesc}
            />

            {/* DUE DATE */}
            <Text style={styles.label}>Due Date (YYYY-MM-DD)</Text>
            {/* TextInput để nhập ngày đến hạn, cập nhật state date khi thay đổi */}
            <TextInput
                style={styles.input}
                placeholder="YYYY-MM-DD"
                onChangeText={setDate}
            />

            {/* PRIORITY */}
            <Text style={styles.label}>Priority</Text>
            {/* Hiển thị 3 nút để chọn mức độ ưu tiên, cập nhật state priority khi chọn */}
            <View style={styles.priorityRow}>
                {/* Duyệt qua các mức độ ưu tiên và tạo nút cho từng mức độ */}
                {['High', 'Medium', 'Low'].map(item => (
                    /* Nút sẽ có màu nền khác nếu được chọn, và khi nhấn sẽ cập nhật mức độ ưu tiên */
                    <TouchableOpacity
                        // Sử dụng item làm key vì mỗi mức độ ưu tiên là duy nhất
                        key={item}
                        style={[
                            // style cơ bản cho nút
                            styles.priorityBtn,
                            // nếu item đang được chọn thì thêm style để đổi màu nền
                            priority === item && styles.priorityActive
                        ]}
                        // Khi nhấn nút, cập nhật state priority với giá trị của item
                        onPress={() => setPriority(item)}
                    >
                        {/* Text hiển thị tên mức độ ưu tiên, đổi màu chữ nếu được chọn */}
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

            {/* SAVE */}
            {/* Nút để lưu task mới, khi nhấn sẽ gọi hàm save để kiểm tra và lưu task vào storage */}
            <TouchableOpacity style={styles.saveBtn} onPress={save}>
                <Text style={styles.saveText}>SAVE TASK</Text>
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
    saveBtn: {
        backgroundColor: '#2196F3',
        padding: 15,
        alignItems: 'center',
        borderRadius: 4,
        marginTop: 10
    },
    saveText: {
        color: '#fff',
        fontWeight: 'bold'
    }
});
