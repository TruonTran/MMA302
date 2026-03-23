//CE180610_BUI TUAN HUY
import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Alert,
  StyleSheet,
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { toggleFavorite, deleteAlbum } from '../data/albums';

const AlbumItem = ({
  album,
  showActions = true,
  showHomePrice = false,
  showHomeDate = false,
}) => {
  const navigation = useNavigation();

  const handleDelete = () => {
    Alert.alert(
      'Delete Album',
      'Are you sure you want to delete this album?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'OK',
          onPress: async () => {
            await deleteAlbum(album.id);
            // ❌ KHÔNG refreshAlbums
            // Home sẽ tự reload bằng useFocusEffect
          },
        },
      ]
    );
  };

  const handleToggleFavorite = async () => {
    await toggleFavorite(album.id);
    // ❌ KHÔNG refreshAlbums
  };

  return (
    <View style={styles.card}>
      <View style={styles.mainRow}>
        {/* ===== LEFT CONTENT ===== */}
        <TouchableOpacity
          style={styles.infoContainer}
          onPress={() =>
            navigation.navigate('AlbumDetail', { album })
          }
        >
          <Text style={styles.albumTitle}>{album.name}</Text>
          <Text style={styles.albumArtist}>{album.artist}</Text>

          {showHomeDate && (
            <Text style={styles.subText}>{album.releaseDate}</Text>
          )}

          <Text style={styles.subText}>{album.genre}</Text>

          {showHomePrice && (
            <Text style={styles.subText}>{album.price}</Text>
          )}

          {showActions && (
            <View style={styles.footerColumn}>
              <Text style={styles.ratingText}>{album.rating} ⭐</Text>
              <TouchableOpacity onPress={handleToggleFavorite}>
                <MaterialIcons
                  name={album.favorite ? 'favorite' : 'favorite-border'}
                  size={24}
                  color="red"
                />
              </TouchableOpacity>
            </View>
          )}
        </TouchableOpacity>

        {/* ===== RIGHT ACTIONS ===== */}
        {showActions && (
          <View style={styles.rightActions}>
            <TouchableOpacity
              onPress={() =>
                navigation.navigate('UpdateAlbum', { album })
              }
            >
              <MaterialIcons name="edit" size={24} color="#2196F3" />
            </TouchableOpacity>

            <TouchableOpacity
              onPress={handleDelete}
              style={{ marginLeft: 15 }}
            >
              <MaterialIcons name="delete" size={24} color="#f44336" />
            </TouchableOpacity>
          </View>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 16,
    marginVertical: 8,
    marginHorizontal: 15,
    elevation: 3,
  },
  mainRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  infoContainer: {
    flex: 1,
  },
  albumTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
  },
  albumArtist: {
    fontSize: 15,
    color: '#555',
    marginBottom: 4,
  },
  subText: {
    fontSize: 13,
    color: '#888',
  },
  footerColumn: {
    marginTop: 10,
  },
  ratingText: {
    fontWeight: 'bold',
    color: '#ffa000',
    marginBottom: 4,
  },
  rightActions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
});

export default AlbumItem;
