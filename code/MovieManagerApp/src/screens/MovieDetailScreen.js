// CE180610_Bui Tuan Huy 

import React, { useState, useEffect } from 'react'; // SỬA: Thêm useEffect
import { View, Text, TouchableOpacity, Alert, StyleSheet, SafeAreaView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { getMovies, saveMovies } from '../storage/movieStorage';

export default function MovieDetailScreen({ route, navigation }) {
  // SỬA: Dùng State để quản lý movie thay vì chỉ lấy từ params
  const [movie, setMovie] = useState(route.params.movie);

  // SỬA: Lắng nghe sự kiện focus để cập nhật dữ liệu mới nhất
  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', async () => {
      const movies = await getMovies();
      const currentMovie = movies.find(m => m.id === movie.id);
      if (currentMovie) {
        setMovie(currentMovie); // Cập nhật lại state với dữ liệu mới từ Storage
      }
    });

    return unsubscribe;
  }, [navigation, movie.id]);

  const deleteMovie = async () => {
    const movies = await getMovies();
    const updated = movies.filter(m => m.id !== movie.id);
    await saveMovies(updated);
    navigation.goBack();
  };

  const showDeleteAlert = () => {
    Alert.alert(
      'Confirm',
      'Delete this movie?',
      [
        { text: 'CANCEL', style: 'cancel' },
        { text: 'DELETE', onPress: deleteMovie, style: 'destructive' },
      ],
      { cancelable: true }
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.headerBar}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="black" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Movie Detail</Text>
      </View>

      <View style={styles.container}>
        <View style={styles.card}>
          <Text style={styles.title}>{movie.movie_title}</Text>
          
          <View style={styles.infoRow}>
            <Text style={styles.label}>Genre: </Text>
            <Text style={styles.value}>{movie.genre}</Text>
          </View>

          <View style={styles.infoRow}>
            <Text style={styles.label}>Release Year: </Text>
            <Text style={styles.value}>{movie.release_year}</Text>
          </View>

          <View style={styles.infoRow}>
            <Text style={styles.label}>Rating: </Text>
            <View style={styles.ratingContainer}>
              <Ionicons name="star" size={16} color="#FFD700" />
              {/* SỬA: Dùng toFixed(1) để hiển thị số thập phân đồng bộ */}
              <Text style={styles.value}> {Number(movie.rating).toFixed(1)}</Text>
            </View>
          </View>

          <View style={styles.infoRow}>
            <Text style={styles.label}>ID: </Text>
            <Text style={styles.value}>{movie.id}</Text>
          </View>
        </View>

        <View style={styles.buttonRow}>
          <TouchableOpacity
            style={[styles.button, styles.editBtn]}
            onPress={() => navigation.navigate('Edit', { movie })}
          >
            <Text style={styles.btnText}>Edit</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.button, styles.deleteBtn]}
            onPress={showDeleteAlert}
          >
            <Text style={styles.btnText}>Delete</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

// Giữ nguyên Stylesheet bên dưới của bạn...
const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#F4F7FE' }, 
  headerBar: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    paddingVertical: 12,
    paddingHorizontal: 16,
    backgroundColor: '#fff',
    elevation: 2,
  },
  backButton: { padding: 4 },
  headerTitle: { fontSize: 18, fontWeight: 'bold', marginLeft: 20, color: '#333' },
  container: { padding: 16 },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 24,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: '#E8EEF8',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 3,
  },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 16, color: '#000' },
  infoRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
  label: { fontSize: 16, color: '#7F8C8D', width: 110 },
  value: { fontSize: 16, color: '#2C3E50', fontWeight: '500' },
  ratingContainer: { flexDirection: 'row', alignItems: 'center' },
  buttonRow: { flexDirection: 'row', justifyContent: 'space-between' },
  button: { flex: 1, paddingVertical: 14, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  editBtn: { backgroundColor: '#2D66ED', marginRight: 12 },
  deleteBtn: { backgroundColor: '#E74C3C' },
  btnText: { color: '#fff', fontWeight: 'bold', fontSize: 16 }
});