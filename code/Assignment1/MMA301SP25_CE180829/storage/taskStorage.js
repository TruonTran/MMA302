import AsyncStorage from '@react-native-async-storage/async-storage';
// Định nghĩa một key để lưu trữ danh sách task trong AsyncStorage, sử dụng một hằng số để đảm bảo tính nhất quán khi truy cập storage
const TASK_KEY = 'TASKS';
// Hàm để lấy danh sách task từ AsyncStorage, trả về một mảng các task, nếu không có dữ liệu nào thì trả về một mảng rỗng
export const getTasks = async () => {
    // Lấy dữ liệu từ AsyncStorage bằng key đã định nghĩa, nếu có dữ liệu thì parse nó từ JSON thành mảng, nếu không có thì trả về mảng rỗng
    const data = await AsyncStorage.getItem(TASK_KEY);
    // Nếu data tồn tại, parse nó từ JSON thành mảng, nếu không thì trả về mảng rỗng
    return data ? JSON.parse(data) : [];
};
// Hàm để lưu danh sách task vào AsyncStorage, nhận vào một mảng các task và lưu nó dưới dạng JSON string
export const saveTasks = async (tasks) => {
    // Chuyển mảng task thành JSON string và lưu vào AsyncStorage với key đã định nghĩa
    await AsyncStorage.setItem(TASK_KEY, JSON.stringify(tasks));
};
