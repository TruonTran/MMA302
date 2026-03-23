// CE180610_Bui Tuan Huy 

import React, { useState } from 'react';
import { 
  View, 
  Text, 
  TextInput, 
  TouchableOpacity, 
  Alert, 
  StyleSheet, 
  ScrollView, 
  SafeAreaView 
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { getMovies, saveMovies } from '../storage/movieStorage';

export default function AddMovieScreen({ navigation }) {
  const [title, setTitle] = useState('');
  const [genre, setGenre] = useState('');
  const [year, setYear] = useState('');
  const [rating, setRating] = useState('');

  // Hàm xử lý nhập Rating: đổi dấu phẩy thành dấu chấm ngay lập tức
  const handleRatingChange = (text) => {
    const formatted = text.replace(',', '.');
    // Chỉ cho phép nhập số và tối đa một dấu chấm
    if (/^\d*\.?\d*$/.test(formatted)) {
      setRating(formatted);
    }
  };

  const save = async () => {
    // 1. Kiểm tra rỗng
    if (!title || !genre || !year || !rating) {
      Alert.alert('Error', 'Please fill all fields');
      return;
    }

    // 2. Ép kiểu dữ liệu
    const ratingValue = parseFloat(rating);
    const yearValue = parseInt(year);

    // 3. Kiểm tra tính hợp lệ của số sao
    if (isNaN(ratingValue) || ratingValue < 0 || ratingValue > 5) {
      Alert.alert('Error', 'Rating must be a number between 0 and 5');
      return;
    }

    try {
      const movies = await getMovies();
      movies.push({
        id: Date.now(),
        movie_title: title,
        genre: genre,
        release_year: yearValue || 0,
        rating: ratingValue // Lưu dạng số thực (4.5)
      });

      await saveMovies(movies);
      
      Alert.alert(
        "Success",
        "Movie added successfully",
        [{ text: "OK", onPress: () => navigation.goBack() }]
      );
    } catch (error) {
      Alert.alert('Error', 'Could not save movie');
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      {/* Header Bar */}
      <View style={styles.headerBar}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={24} color="black" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Add Movie</Text>
      </View>

      <ScrollView style={styles.container}>
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Movie Title</Text>
          <TextInput 
            style={styles.input} 
            placeholder="Inception" 
            placeholderTextColor="#ccc"
            value={title}
            onChangeText={setTitle} 
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Genre</Text>
          <TextInput 
            style={styles.input} 
            placeholder="Sci-Fi" 
            placeholderTextColor="#ccc"
            value={genre}
            onChangeText={setGenre} 
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Release Year</Text>
          <TextInput 
            style={styles.input} 
            placeholder="2010" 
            placeholderTextColor="#ccc"
            keyboardType="numeric" 
            value={year}
            onChangeText={setYear} 
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Rating (0-5)</Text>
          <TextInput 
            style={styles.input} 
            placeholder="4.5" 
            placeholderTextColor="#ccc"
            keyboardType="decimal-pad" // Hiện bàn phím có dấu chấm/phẩy
            value={rating}
            onChangeText={handleRatingChange} 
          />
        </View>

        <View style={styles.buttonRow}>
          <TouchableOpacity 
            style={[styles.button, styles.cancelBtn]} 
            onPress={() => navigation.goBack()}
          >
            <Text style={styles.cancelBtnText}>Cancel</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={[styles.button, styles.saveBtn]} 
            onPress={save}
          >
            <Text style={styles.saveBtnText}>Save Movie</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#F8F9FE' },
  headerBar: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    padding: 16, 
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#eee'
  },
  backBtn: { paddingRight: 10 },
  headerTitle: { fontSize: 20, fontWeight: 'bold' },
  container: { flex: 1, padding: 20 },
  inputGroup: { marginBottom: 20 },
  label: { fontSize: 14, fontWeight: 'bold', color: '#555', marginBottom: 8 },
  input: { 
    backgroundColor: '#fff',
    borderWidth: 1, 
    borderColor: '#E2E8F0', 
    borderRadius: 10, 
    padding: 15, 
    fontSize: 16,
    color: '#333'
  },
  buttonRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 20, paddingBottom: 40 },
  button: { paddingVertical: 15, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  cancelBtn: { backgroundColor: '#718096', flex: 2, marginRight: 15 },
  saveBtn: { backgroundColor: '#2563EB', flex: 1 },
  cancelBtnText: { color: '#fff', fontWeight: '600', fontSize: 16 },
  saveBtnText: { color: '#fff', fontWeight: '600', fontSize: 14 }
});