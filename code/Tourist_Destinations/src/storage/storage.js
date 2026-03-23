import AsyncStorage from '@react-native-async-storage/async-storage';

const KEY = 'places';

export const getPlaces = async () => {
    const data = await AsyncStorage.getItem(KEY);
    return data ? JSON.parse(data) : [];
};

export const savePlaces = async (places) => {
    await AsyncStorage.setItem(KEY, JSON.stringify(places));
};