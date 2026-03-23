//CE180610_BUI TUAN HUY

import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import InputField from '../components/InputField';

const AlbumDetailScreen = () => {
  const navigation = useNavigation();
  const route = useRoute();

  // ✅ Chỉ lấy album
  const { album } = route.params || {};

  if (!album) {
    return (
      <View style={styles.errorContainer}>
        <Text>Không tìm thấy dữ liệu album!</Text>
      </View>
    );
  }

  return (
    <View style={styles.mainContainer}>
      {/* ===== HEADER ===== */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Album Detail</Text>

        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.backBtn}
        >
          <Ionicons name="arrow-back" size={28} color="black" />
        </TouchableOpacity>
      </View>

      {/* ===== CONTENT ===== */}
      <ScrollView
        style={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <InputField value={album.name} placeholder="Name" editable={false} />
        <InputField value={album.artist} placeholder="Artist" editable={false} />
        <InputField value={album.releaseDate} placeholder="Release Date" editable={false} />
        <InputField value={album.genre} placeholder="Genre" editable={false} />
        <InputField
          value={album.trackCount?.toString()}
          placeholder="Tracks"
          editable={false}
        />
        <InputField
          value={`${album.price}`}
          placeholder="Price"
          editable={false}
        />
        <InputField
          value={`${album.rating} / 5`}
          placeholder="Rating"
          editable={false}
        />
      </ScrollView>

      {/* ===== EDIT BUTTON ===== */}
      <TouchableOpacity
        style={styles.editButton}
        onPress={() => navigation.navigate('UpdateAlbum', { album })}
      >
        <Text style={styles.editButtonText}>EDIT</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    backgroundColor: '#fff',
  },

  /* ===== HEADER ===== */
  header: {
    paddingHorizontal: 20,
    paddingTop: 40,   // an toàn StatusBar
    paddingBottom: 10,
    backgroundColor: '#fff',
  },
  headerTitle: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 8,
  },
  backBtn: {
    width: 40,
    paddingVertical: 5,
    marginLeft: -5,   // canh trái đẹp hơn
  },

  /* ===== CONTENT ===== */
  content: {
    flex: 1,
    paddingHorizontal: 20,
  },

  /* ===== EDIT BUTTON ===== */
  editButton: {
    backgroundColor: '#2196F3',
    paddingVertical: 16,
    alignItems: 'center',
  },
  editButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    letterSpacing: 2,
  },

  /* ===== ERROR ===== */
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default AlbumDetailScreen;
