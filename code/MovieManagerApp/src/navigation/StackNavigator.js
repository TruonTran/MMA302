// CE180610_Bui Tuan Huy 

import { createNativeStackNavigator } from '@react-navigation/native-stack';

import MovieListScreen from '../screens/MovieListScreen';
import MovieDetailScreen from '../screens/MovieDetailScreen';
import EditMovieScreen from '../screens/EditMovieScreen';
import AddMovieScreen from '../screens/AddMovieScreen';

const Stack = createNativeStackNavigator();

export default function StackNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="MovieList" component={MovieListScreen} />
      <Stack.Screen name="AddMovie" component={AddMovieScreen} />
      <Stack.Screen name="Detail" component={MovieDetailScreen} />
      <Stack.Screen name="Edit" component={EditMovieScreen} />
    </Stack.Navigator>
  );
}
