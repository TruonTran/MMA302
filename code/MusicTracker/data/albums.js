//CE180610_BUI TUAN HUY

import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = 'albums';

// ===== GET =====
export const getAlbums = async () => {
  try {
    const storedAlbums = await AsyncStorage.getItem(STORAGE_KEY);
    return storedAlbums ? JSON.parse(storedAlbums) : [];
  } catch (error) {
    console.error('Error getting albums:', error);
    return [];
  }
};

// ===== ADD =====
export const addAlbum = async (album) => {
  try {
    const albums = await getAlbums();
    albums.push(album);
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(albums));
  } catch (error) {
    console.error('Error adding album:', error);
  }
};

// ===== UPDATE (FIXED) =====
export const updateAlbum = async (updatedAlbum) => {
  const albums = await getAlbums();

  const newAlbums = albums.map(album =>
    album.id === updatedAlbum.id
      ? {
          ...album,
          ...updatedAlbum,
          trackCount: Number(updatedAlbum.trackCount),
          price: Number(updatedAlbum.price),
          rating: Number(updatedAlbum.rating),
        }
      : album
  );

  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(newAlbums));
};

// ===== FAVORITE =====
export const toggleFavorite = async (id) => {
  try {
    const albums = await getAlbums();
    const newAlbums = albums.map((album) =>
      album.id === id ? { ...album, favorite: !album.favorite } : album
    );
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(newAlbums));
  } catch (error) {
    console.error('Error toggling favorite:', error);
  }
};
