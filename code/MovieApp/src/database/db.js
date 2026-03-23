// CE180610_Bui Tuan Huy

import * as SQLite from 'expo-sqlite';
// Mở hoặc tạo database
const db = SQLite.openDatabaseSync('moviesApp.db');
/**
* Khởi tạo database và tạo bảng movies nếu chưa tồn tại
* Bảng gồm các cột: id, title, category, release_year, status, poster_uri

*/
export const initDatabase = () => {
try {
db.execSync(`
CREATE TABLE IF NOT EXISTS movies (
id INTEGER PRIMARY KEY AUTOINCREMENT,
title TEXT NOT NULL,
category TEXT NOT NULL,
release_year INTEGER NOT NULL,
status TEXT DEFAULT 'To Watch',
poster_uri TEXT
);
`);
console.log('✅ Database initialized successfully');
} catch (error) {
console.error('❌ Error initializing database:', error);
}
};
// Khởi tạo database ngay khi module được import
// Điều này đảm bảo bảng được tạo TRƯỚC KHI bất kỳ screen nào gọi database functions
initDatabase();
/**
* Lấy tất cả movies từ database
* @returns {Array} Mảng các movies
*/
export const getAllMovies = () => {
try {
const allRows = db.getAllSync('SELECT * FROM movies ORDER BY id DESC');
return allRows;
} catch (error) {
console.error('❌ Error getting all movies:', error);
return [];
}
};
/**
* Thêm movie mới vào database
* @param {string} title - Tên phim
* @param {string} category - Thể loại phim
* @param {number} releaseYear - Năm phát hành
* @param {string} status - Trạng thái (To Watch, Watched, Favorite)
* @param {string} posterUri - Đường dẫn ảnh poster (tùy chọn)
* @returns {boolean} true nếu thành công, false nếu thất bại
*/
export const addMovie = (title, category, releaseYear, status = 'To Watch', 
posterUri = null) => {

try {
const result = db.runSync(
'INSERT INTO movies (title, category, release_year, status, poster_uri) VALUES (?, ?, ?, ?, ?)',
[title, category, releaseYear, status, posterUri]
);
console.log('✅ Movie added with ID:', result.lastInsertRowId);
return true;
} catch (error) {
console.error('❌ Error adding movie:', error);
return false;
}
};
/**
* Xóa movie khỏi database theo ID
* @param {number} id - ID của movie cần xóa
* @returns {boolean} true nếu thành công, false nếu thất bại
*/
export const deleteMovie = (id) => {
try {
const result = db.runSync('DELETE FROM movies WHERE id = ?', [id]);
console.log('✅ Movie deleted, rows affected:', result.changes);
return true;
} catch (error) {
console.error('❌ Error deleting movie:', error);
return false;
}
};
/**
* Cập nhật thông tin movie
* @param {number} id - ID của movie
* @param {string} title - Tên phim
* @param {string} category - Thể loại
* @param {number} releaseYear - Năm phát hành
* @param {string} status - Trạng thái
* @param {string} posterUri - Đường dẫn poster
* @returns {boolean} true nếu thành công, false nếu thất bại
*/
export const updateMovie = (id, title, category, releaseYear, status, posterUri) => {
try {
const result = db.runSync(
'UPDATE movies SET title = ?, category = ?, release_year = ?, status = ?, poster_uri = ? WHERE id = ?',[title, category, releaseYear, status, posterUri, id]
);
console.log('✅ Movie updated, rows affected:', result.changes);

return true;
} catch (error) {
console.error('❌ Error updating movie:', error);
return false;
}
};
/**
* Cập nhật trạng thái của movie
* @param {number} id - ID của movie
* @param {string} newStatus - Trạng thái mới
* @returns {boolean} true nếu thành công, false nếu thất bại
*/
export const updateMovieStatus = (id, newStatus) => {
try {
const result = db.runSync(
'UPDATE movies SET status = ? WHERE id = ?',
[newStatus, id]
);
console.log('✅ Status updated, rows affected:', result.changes);
return true;
} catch (error) {
console.error('❌ Error updating status:', error);
return false;
}
};
/**
* Lấy thông tin chi tiết của một movie theo ID
* @param {number} id - ID của movie
* @returns {Object|null} Thông tin movie hoặc null
*/
export const getMovieById = (id) => {
try {
const movie = db.getFirstSync('SELECT * FROM movies WHERE id = ?', 
[id]);
return movie;
} catch (error) {
console.error('❌ Error getting movie by ID:', error);
return null;
}
};
/**
* Tìm kiếm movies theo title hoặc category
* @param {string} searchQuery - Từ khóa tìm kiếm
* @returns {Array} Danh sách movies tìm được
*/
export const searchMovies = (searchQuery) => {

try {
const query = `%${searchQuery}%`;
const results = db.getAllSync(
'SELECT * FROM movies WHERE title LIKE ? OR category LIKE ? ORDER BY release_year DESC',
[query, query]
);
return results;
} catch (error) {
console.error('❌ Error searching movies:', error);
return [];
}
};
/**
* Lọc movies theo năm phát hành và/hoặc trạng thái
* @param {number} year - Năm phát hành (null nếu không lọc)
* @param {string} status - Trạng thái (null nếu không lọc)
* @returns {Array} Danh sách movies
*/
export const filterMovies = (year = null, status = null) => {
try {
let query = 'SELECT * FROM movies WHERE 1=1';
const params = [];
if (year) {
query += ' AND release_year = ?';
params.push(year);
}
if (status) {
query += ' AND status = ?';
params.push(status);
}
query += ' ORDER BY release_year DESC';
const results = db.getAllSync(query, params);
return results;
} catch (error) {
console.error('❌ Error filtering movies:', error);
return [];
}
};
/**
* Task 5: Thống kê số lượng movies theo category
* @returns {Array} Danh sách {category, total_movies}
*/

export const getMovieCountByCategory = () => {
try {
const results = db.getAllSync(`
SELECT category, COUNT(*) AS total_movies
FROM movies
GROUP BY category
ORDER BY total_movies DESC
`);
return results;
} catch (error) {
console.error('❌ Error getting movie count by category:', error);
return [];
}
};
/**
* Task 6: Lấy các năm có số lượng phim Favorite cao bất thường
* @returns {Array} Danh sách {release_year, favorite_count}
*/
export const getAbnormallyHighFavoriteYears = () => {
try {
const results = db.getAllSync(`
SELECT release_year, COUNT(*) AS favorite_count
FROM movies
WHERE status = 'Favorite'
GROUP BY release_year
HAVING favorite_count > (
SELECT AVG(count_per_year) * 1.3 FROM (
SELECT COUNT(*) AS count_per_year
FROM movies
WHERE status = 'Favorite'
GROUP BY release_year
)
)
ORDER BY favorite_count DESC
`);
return results;
} catch (error) {
console.error('❌ Error getting abnormally high favorite years:', 
error);
return [];
}
};
/**
* Lấy tất cả movies theo status
* @param {string} status - Trạng thái
* @returns {Array} Danh sách movies
*/

export const getMoviesByStatus = (status) => {
try {
const results = db.getAllSync(
'SELECT * FROM movies WHERE status = ? ORDER BY release_year DESC',
[status]
);
return results;
} catch (error) {
console.error('❌ Error getting movies by status:', error);
return [];
}
};
/**
* Lấy thống kê tổng quan
* @returns {Object} Thống kê {total, watched, toWatch, favorite}
*/
export const getMovieStats = () => {
try {
const total = db.getFirstSync('SELECT COUNT(*) as count FROM movies')?.count || 0;
const watched = db.getFirstSync('SELECT COUNT(*) as count FROM movies WHERE status = ?', ['Watched'])?.count || 0;
const toWatch = db.getFirstSync('SELECT COUNT(*) as count FROM movies WHERE status = ?', ['To Watch'])?.count || 0;
const favorite = db.getFirstSync('SELECT COUNT(*) as count FROM movies WHERE status = ?', ['Favorite'])?.count || 0;
return { total, watched, toWatch, favorite };
} catch (error) {
console.error('❌ Error getting movie stats:', error);
return { total: 0, watched: 0, toWatch: 0, favorite: 0 };
}
};
/**
* Task 8: Export tất cả movies ra JSON
* @returns {Array} Danh sách movies
*/
export const exportMoviesData = () => {
try {
return getAllMovies();
} catch (error) {
console.error('❌ Error exporting movies data:', error);
return [];
}
};
/**

* Task 8: Import movies từ JSON
* @param {Array} moviesData - Danh sách movies cần import
* @param {boolean} overwrite - Ghi đè nếu trùng ID
* @returns {Object} {success: number, failed: number, skipped: number}
*/
export const importMoviesData = (moviesData, overwrite = false) => {
let success = 0;
let failed = 0;
let skipped = 0;
try {
moviesData.forEach((movie) => {
try {
// Kiểm tra xem movie có ID đã tồn tại chưa
const existing = movie.id ? getMovieById(movie.id) : null;
if (existing) {
if (overwrite) {
// Ghi đè
const updated = updateMovie(
movie.id,
movie.title,
movie.category,
movie.release_year,
movie.status,
movie.poster_uri
);
if (updated) success++;
else failed++;
} else {
// Bỏ qua
skipped++;
}
} else {
// Thêm mới
const added = addMovie(
movie.title,
movie.category,
movie.release_year,
movie.status,
movie.poster_uri
);
if (added) success++;
else failed++;
}
} catch (err) {
console.error('❌ Error importing movie:', err);
failed++;
}

});
return { success, failed, skipped };
} catch (error) {
console.error('❌ Error importing movies data:', error);
return { success, failed, skipped };
}
};
/**
* Xóa tất cả movies (dùng cho testing)
* @returns {boolean} true nếu thành công
*/
export const deleteAllMovies = () => {
try {
db.runSync('DELETE FROM movies');
console.log('✅ All movies deleted');
return true;
} catch (error) {
console.error('❌ Error deleting all movies:', error);
return false;
}
}