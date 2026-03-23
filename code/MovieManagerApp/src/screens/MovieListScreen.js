// CE180610_Bui Tuan Huy 

import React, { useEffect, useState } from 'react';
import { 
  View, Text, FlatList, TextInput, TouchableOpacity, 
  StyleSheet, Image, SafeAreaView 
} from 'react-native';
import { Ionicons } from '@expo/vector-icons'; // Đảm bảo bạn đã cài expo-vector-icons
import { getMovies } from '../storage/movieStorage';

export default function MovieListScreen({ navigation }) {
  const [movies, setMovies] = useState([]);
  const [search, setSearch] = useState('');

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', async () => {
      const data = await getMovies();
      setMovies(data);
    });
    return unsubscribe;
  }, [navigation]);

  const filtered = movies.filter(m =>
    m.movie_title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        {/* Header Title */}
        <Text style={styles.headerText}>Movie Manager</Text>

        {/* Banner Image */}
      {/* Banner Image */}
<Image
  source={require('../../assets/download.jpg')} 
  style={styles.banner}
  resizeMode="cover"
/>
        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <Ionicons name="search" size={20} color="#888" style={styles.searchIcon} />
          <TextInput
            style={styles.search}
            placeholder="Search by title..."
            value={search}
            onChangeText={setSearch}
          />
        </View>

        {/* List of Movies */}
      <FlatList
  data={filtered}
  keyExtractor={item => item.id.toString()}
  contentContainerStyle={{ paddingBottom: 80 }}
  renderItem={({ item }) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() => navigation.navigate('Detail', { movie: item })}
    >
      {/* Phần tiêu đề và số sao nằm trên cùng một hàng */}
      <View style={styles.cardHeader}>
        <Text style={styles.title}>{item.movie_title}</Text>
        <Text style={styles.rating}>
          ⭐ {item.rating ? item.rating.toString() : "0"} 
        </Text>
      </View>
      
      {/* Các thông tin chi tiết bên dưới giống ảnh mẫu */}
      <View style={styles.infoRow}>
        <Text style={styles.label}>Genre:</Text>
        <Text style={styles.value}>{item.genre}</Text>
      </View>
      <View style={styles.infoRow}>
        <Text style={styles.label}>Year:</Text>
        <Text style={styles.value}>{item.release_year}</Text>
      </View>
      <View style={styles.infoRow}>
        <Text style={styles.label}>ID:</Text>
        <Text style={styles.value}>{item.id}</Text>
      </View>
    </TouchableOpacity>
  )}
/>

        {/* Floating Action Button (+) */}
        <TouchableOpacity style={styles.fab} onPress={() => navigation.navigate('AddMovie')}>
          <Ionicons name="add" size={30} color="white" />
        </TouchableOpacity>

       
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#fff' },
  container: { flex: 1, backgroundColor: '#fff' },
  headerText: { fontSize: 20, fontWeight: 'bold', padding: 10, color: '#333' },
  banner: { width: '100%', height: 120, marginBottom: 15 },
  
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#eee',
    borderRadius: 10,
    marginHorizontal: 16,
    paddingHorizontal: 10,
    marginBottom: 15,
    // Shadow cho thanh search
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
  },
  searchIcon: { marginRight: 8 },
  search: { flex: 1, height: 45, fontSize: 16 },

  card: {
    backgroundColor: '#fff',
    marginHorizontal: 16,
    marginBottom: 15,
    padding: 15,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#f0f0f0',
    // Shadow cho card
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
  },
 cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between', // Đẩy title sang trái, rating sang phải
    alignItems: 'center',
    marginBottom: 10,
  },
  title: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#333',
    flex: 1, // Để tiêu đề không đè lên số sao nếu quá dài
  },
  rating: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FFD700', // Màu vàng cho số sao giống mẫu
    marginLeft: 10,
  },
  infoRow: {
    flexDirection: 'row',
    marginBottom: 4,
  },
  label: {
    width: 60,
    color: '#888',
    fontSize: 14,
  },
  value: {
    color: '#333',
    fontSize: 14,
    fontWeight: '500',
  },


  fab: {
    position: 'absolute',
    right: 20,
    bottom: 100,
    backgroundColor: '#3b5998',
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 5,
  },

  bottomNav: {
    flexDirection: 'row',
    height: 70,
    borderTopWidth: 1,
    borderTopColor: '#eee',
    justifyContent: 'space-around',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  navItem: { alignItems: 'center' },
  navText: { fontSize: 12, marginTop: 4, color: '#888' }
});