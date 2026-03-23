// CE180610_Bui Tuan Huy 

import React, { useState } from 'react';
import { 
  View, Text, TextInput, TouchableOpacity, 
  StyleSheet, Alert, ScrollView 
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { getMovies, saveMovies } from '../storage/movieStorage';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function EditMovieScreen({ route, navigation }) {
  const { movie } = route.params;

  const [title, setTitle] = useState(movie.movie_title);
  const [genre, setGenre] = useState(movie.genre);
  const [year, setYear] = useState(String(movie.release_year));
  const [rating, setRating] = useState(String(movie.rating));

  // Hàm xử lý nhập Rating: đổi dấu phẩy thành dấu chấm ngay lập tức
  const handleRatingChange = (text) => {
    const formatted = text.replace(',', '.');
    // Chỉ cho phép nhập số và tối đa một dấu chấm
    if (/^\d*\.?\d*$/.test(formatted)) {
      setRating(formatted);
    }
  };

  const save = async () => {
    // SỬA: Dùng parseFloat để lấy số thập phân thay vì Number
    const ratingValue = parseFloat(rating);
    
    const movies = await getMovies();
    const updated = movies.map(m =>
      m.id === movie.id
        ? { 
            ...m, 
            movie_title: title, 
            genre, 
            release_year: Number(year), 
            rating: ratingValue // Lưu giá trị số thực đã xử lý
          }
        : m
    );
    
    await saveMovies(updated);

    Alert.alert(
      "Saved",
      "Movie updated",
      [{ text: "OK", onPress: () => navigation.goBack() }]
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.headerBar}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color="black" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Edit Movie</Text>
      </View>

      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Movie Title</Text>
          <TextInput 
            style={styles.input} 
            value={title} 
            onChangeText={setTitle} 
            placeholder="Enter title"
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Genre</Text>
          <TextInput 
            style={styles.input} 
            value={genre} 
            onChangeText={setGenre} 
            placeholder="Enter genre"
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Release Year</Text>
          <TextInput 
            style={styles.input} 
            value={year} 
            keyboardType="numeric" 
            onChangeText={setYear} 
            placeholder="Enter year"
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Rating (0-5)</Text>
          <TextInput 
            style={styles.input} 
            value={rating} 
            // SỬA: Dùng decimal-pad và gọi hàm handleRatingChange
            keyboardType="decimal-pad" 
            onChangeText={handleRatingChange} 
            placeholder="Enter rating"
          />
        </View>

        <TouchableOpacity style={styles.saveButton} onPress={save}>
          <Text style={styles.saveBtnText}>Save</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

// Giữ nguyên toàn bộ styles của bạn
const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#F9FBFF' },
  headerBar: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    padding: 16, 
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0'
  },
  headerTitle: { fontSize: 18, fontWeight: 'bold', marginLeft: 25 },
  container: { padding: 20 },
  inputGroup: { marginBottom: 18 },
  label: { fontSize: 14, fontWeight: 'bold', color: '#4A5568', marginBottom: 8 },
  input: { 
    backgroundColor: '#fff',
    borderWidth: 1, 
    borderColor: '#E2E8F0', 
    borderRadius: 10, 
    padding: 15, 
    fontSize: 16,
    color: '#333',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    elevation: 1,
  },
  saveButton: { 
    backgroundColor: '#2D66ED', 
    paddingVertical: 16, 
    borderRadius: 10, 
    alignItems: 'center',
    marginTop: 10,
    elevation: 3,
    shadowColor: '#2D66ED',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
  },
  saveBtnText: { color: '#fff', fontWeight: 'bold', fontSize: 16 }
});