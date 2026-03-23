//CE180610_BUI TUAN HUY


import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Alert, StyleSheet, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { updateAlbum } from '../data/albums';
import InputField from '../components/InputField';

const UpdateAlbumScreen = ({ route, navigation }) => {
  const { album } = route.params;
  const [data, setData] = useState({ ...album });

  const handleSave = async () => {
  if (!data.name?.trim() || !data.artist?.trim()) {
    Alert.alert('Error', 'Please enter Album Name and Artist!');
    return;
  }

  const isInvalidNumber = (val) => val === '' || isNaN(Number(val));

  if (
    isInvalidNumber(data.trackCount) ||
    isInvalidNumber(data.price) ||
    isInvalidNumber(data.rating)
  ) {
    Alert.alert('Error', 'Track Count, Price, and Rating must be numeric');
    return;
  }

  // 🔥 ÉP KIỂU TRƯỚC KHI UPDATE (CỰC KỲ QUAN TRỌNG)
  const updatedAlbum = {
    ...data,
    id: data.id, // GIỮ NGUYÊN ID
    trackCount: Number(data.trackCount),
    price: Number(data.price),
    rating: Number(data.rating),
  };

  try {
    await updateAlbum(updatedAlbum);

    Alert.alert('Success', 'Album updated successfully', [
      { text: 'OK', onPress: () => navigation.goBack() }
    
    ]);
  } catch (error) {
    Alert.alert('Error', 'Could not update album.');
  }
};


  return (
    <View style={styles.mainContainer}>
      {/* Header: Title phía trên, Back phía dưới như yêu cầu */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Update Album</Text>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={28} color="black" />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <InputField 
          value={data.name} 
          placeholder="Album Name" 
          onChangeText={t => setData({...data, name: t})} 
        />
        <InputField 
          value={data.artist} 
          placeholder="Artist" 
          onChangeText={t => setData({...data, artist: t})} 
        />
        <InputField 
          value={data.releaseDate} 
          placeholder="Release Date" 
          onChangeText={t => setData({...data, releaseDate: t})} 
        />
        <InputField 
          value={data.genre} 
          placeholder="Genre" 
          onChangeText={t => setData({...data, genre: t})} 
        />
        
        {/* Các trường bắt buộc nhập số */}
        <InputField 
          value={data.trackCount} 
          placeholder="Tracks" 
          onChangeText={t => setData({...data, trackCount: t})} 
          keyboardType="numeric" 
        />
        <InputField 
          value={data.price} 
          placeholder="Price" 
          onChangeText={t => setData({...data, price: t})} 
          keyboardType="numeric" 
        />
        <InputField 
          value={data.rating} 
          placeholder="Rating" 
          onChangeText={t => setData({...data, rating: t})} 
          keyboardType="numeric" 
        />
      </ScrollView>

      {/* Nút Save sát đáy */}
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
    paddingTop: 45, // Khoảng cách an toàn cho StatusBar
    paddingBottom: 10 
  },
  headerTitle: { 
    fontSize: 26, 
    fontWeight: 'bold', 
    color: '#000', 
    marginBottom: 8 
  },
  backBtn: { 
    width: 40, 
    paddingVertical: 5,
    marginLeft: -5 
  },
  content: { 
    flex: 1, 
    paddingHorizontal: 20 
  },
  saveButton: { 
    backgroundColor: '#2196F3', 
    paddingVertical: 18, 
    alignItems: 'center',
    justifyContent: 'center' 
  },
  saveButtonText: { 
    color: '#fff', 
    fontSize: 16, 
    fontWeight: 'bold', 
    letterSpacing: 1 
  },
});

export default UpdateAlbumScreen;