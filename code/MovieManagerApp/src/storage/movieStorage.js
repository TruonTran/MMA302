// CE180610_Bui Tuan Huy 

import AsyncStorage from '@react-native-async-storage/async-storage';

const KEY = 'MOVIES';

export const getMovies = async () => {
  const data = await AsyncStorage.getItem(KEY);
  return data ? JSON.parse(data) : [];
};

export const saveMovies = async (movies) => {
  await AsyncStorage.setItem(KEY, JSON.stringify(movies));
};
