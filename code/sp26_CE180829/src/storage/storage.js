import AsyncStorage from '@react-native-async-storage/async-storage';
// đổi chổ này 
const STORAGE_KEY = 'FLAST_LIST';

export const getPlaces = async () => {
    try {
        const json = await AsyncStorage.getItem(STORAGE_KEY);
        const places = json ? JSON.parse(json) : [];
        console.log("Storage: Loaded places from AsyncStorage:", places); // Debugging
        return places;
    } catch (error) {
        console.error("Storage: Error loading places from AsyncStorage:", error);
        return [];
    }
};

export const savePlaces = async (places) => {
    try {
        const dataToSave = JSON.stringify(places);
        console.log("Storage: Attempting to save data to AsyncStorage:", dataToSave); // Debugging: Log data before saving
        await AsyncStorage.setItem(STORAGE_KEY, dataToSave);
        console.log("Storage: Successfully saved places to AsyncStorage."); // Debugging: Confirm save success
    } catch (error) {
        console.error("Storage: Error saving places to AsyncStorage:", error); // Debugging: Log save error
    }
};