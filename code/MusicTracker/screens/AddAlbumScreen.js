//CE180610_BUI TUAN HUY

import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Alert, StyleSheet, ScrollView } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { addAlbum } from '../data/albums';
import InputField from '../components/InputField';

const AddAlbumScreen = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const { refreshAlbums } = route.params || {};

  const [album, setAlbum] = useState({
    id: Date.now().toString(),
    name: '', artist: '', releaseDate: '', genre: '',
    trackCount: '', price: '', rating: '', favorite: false,
  });

  const handleSave = async () => {
    // 1. Kiểm tra dữ liệu đầu vào
    if (!album.name || !album.artist) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    try {
      // 2. Thực hiện thêm album
      await addAlbum(album);

      // 3. Hiển thị thông báo thành công
      Alert.alert(
        'Success',               // Tiêu đề
        'Album added successfully', // Nội dung
        [
          { 
            text: 'OK', 
            onPress: () => {
              if (refreshAlbums) refreshAlbums();
              navigation.goBack(); // Quay về sau khi người dùng nhấn OK
            } 
          }
        ]
      );
    } catch (error) {
      Alert.alert('Error', 'Could not add album. Please try again.');
    }
  };

  return (
    <View style={styles.mainContainer}>
      {/* Header chuẩn Figure 3: Title trên, Mũi tên dưới */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Add Album</Text>
        <TouchableOpacity 
          onPress={() => navigation.goBack()}
          style={styles.backBtn}
        >
          <Ionicons name="arrow-back" size={28} color="black" />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <InputField placeholder="Album Name" value={album.name} onChangeText={(text) => setAlbum({...album, name: text})} />
        <InputField placeholder="Artist" value={album.artist} onChangeText={(text) => setAlbum({...album, artist: text})} />
        <InputField placeholder="Release Date (YYYY-MM-DD)" value={album.releaseDate} onChangeText={(text) => setAlbum({...album, releaseDate: text})} />
        <InputField placeholder="Genre" value={album.genre} onChangeText={(text) => setAlbum({...album, genre: text})} />
        <InputField placeholder="Track Count" value={album.trackCount} onChangeText={(text) => setAlbum({...album, trackCount: text})} keyboardType="numeric" />
        <InputField placeholder="Price" value={album.price} onChangeText={(text) => setAlbum({...album, price: text})} keyboardType="numeric" />
        <InputField placeholder="Rating" value={album.rating} onChangeText={(text) => setAlbum({...album, rating: text})} keyboardType="numeric" />
      </ScrollView>

      <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
        <Text style={styles.saveButtonText}>SAVE</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  mainContainer: { 
    flex: 1, 
    backgroundColor: '#fff' 
  },
  header: { 
    paddingHorizontal: 20, 
    paddingTop: 40, 
    paddingBottom: 10,
    backgroundColor: '#fff',
  },
  headerTitle: { 
    fontSize: 26, 
    fontWeight: 'bold', 
    color: '#000',
    marginBottom: 5 
  },
  backBtn: {
    width: 40, 
    paddingVertical: 5,
    marginLeft: -5,
  },
  content: { 
    flex: 1,
    paddingHorizontal: 20 
  },
  saveButton: { 
    backgroundColor: '#0a5ea2', 
    paddingVertical: 18, 
    alignItems: 'center',
    justifyContent: 'center'
  },
  saveButtonText: { 
    color: '#fff', 
    fontWeight: 'bold', 
    fontSize: 16,
    letterSpacing: 1
  }
});

export default AddAlbumScreen;