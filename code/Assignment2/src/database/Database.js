// import SQLite from 'react-native-sqlite-storage';
// thay thành lệnh bên dưới để đúng với expo
import * as SQLite from 'expo-sqlite';
// Mở hoặc tạo cơ sở dữ liệu 
// const db = SQLite.openDatabase(
//     {
//         name: 'TaskManager.db',
//         location: 'default',
//     },
//     () => { },
//     error => { console.log(error) }
// );

// data layer của app làm việc với database, cung cấp các hàm để thêm/sửa/xóa/lấy dữ liệu công việc, được gọi từ các component như TaskForm và TaskList
let db;
// Khởi tạo cơ sở dữ liệu và tạo bảng 
export const initDatabase = async () => {

    db = await SQLite.openDatabaseAsync('TaskManager.db');
    // khởi tạo bảng tasks nếu chưa tồn tại, với các cột id, title, description, dueDate
    await db.execAsync(`
        CREATE TABLE IF NOT EXISTS tasks (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            title TEXT,
            description TEXT,
            dueDate TEXT
        );
    `);

};

// Thêm công việc mới
export const addTask = async (title, description, dueDate, callback) => {

    await db.runAsync(
        'INSERT INTO tasks (title, description, dueDate) VALUES (?, ?, ?)',
        [title, description, dueDate]
    );

    if (callback) callback();

};

// Lấy danh sách công việc 
export const getTasks = async (callback) => {
    const result = await db.getAllAsync('SELECT * FROM tasks');
    callback(result);

};

// Cập nhật công việc 
export const updateTask = async (id, title, description, dueDate, callback) => {

    await db.runAsync(
        'UPDATE tasks SET title = ?, description = ?, dueDate = ? WHERE id = ?',
        [title, description, dueDate, id]
    );

    if (callback) callback();

};

// Xóa công việc 
export const deleteTask = async (id, callback) => {

    await db.runAsync(
        'DELETE FROM tasks WHERE id = ?',
        [id]
    );

    if (callback) callback();

};

// Tìm kiếm công việc 
export const searchTasks = async (query, callback) => {

    const result = await db.getAllAsync(
        'SELECT * FROM tasks WHERE title LIKE ? OR description LIKE ?',
        [`%${query}%`, `%${query}%`]
    );

    callback(result);

}; 