//CE180610_BUI TUAN HUY


import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  Image,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { getAlbums } from '../data/albums';
import AlbumItem from '../components/AlbumItem';
import SearchBar from '../components/SearchBar';

const HomeScreen = ({ navigation }) => {
  const [albums, setAlbums] = useState([]);
  const [search, setSearch] = useState('');

  const loadAlbums = async () => {
    const data = await getAlbums();
    setAlbums(data);
  };

  // 🔥 TỰ ĐỘNG LOAD LẠI KHI QUAY VỀ HOME
  useFocusEffect(
    useCallback(() => {
      loadAlbums();
    }, [])
  );

  const filtered = albums.filter(a =>
    a.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <SafeAreaView style={styles.safe}>
      <Text style={styles.title}>Home</Text>

      <SearchBar value={search} onChangeText={setSearch} />

      <Image source={require('../assets/banner.jpg')} style={styles.banner} />

      <FlatList
        data={filtered}
        keyExtractor={item => item.id.toString()}
        renderItem={({ item }) => (
          <AlbumItem
            album={item}
            navigation={navigation}
            showHomePrice={true}
            showActions={true}
          />
        )}
        ListEmptyComponent={
          <Text style={styles.empty}>No albums found</Text>
        }
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#fff' },
  title: { fontSize: 22, fontWeight: 'bold', padding: 16 },
  banner: { width: '100%', height: 120 },
  empty: { textAlign: 'center', marginTop: 20, color: '#999' },
});

export default HomeScreen;
