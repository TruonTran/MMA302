import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { colors } from '../styles';
import HomeScreen from '../screens/HomeScreen';
import AddNoteScreen from '../screens/AddNoteScreen';
import EditNoteScreen from '../screens/EditScreen';

const Stack = createNativeStackNavigator();
const Navigation = () => {
    return (
        <NavigationContainer>
            <Stack.Navigator
                screenOptions={{
                    headerStyle: { backgroundColor: colors.primary },
                    headerTintColor: colors.white,
                    headerTitleStyle: { fontWeight: '600', fontSize: 18 },
                }}
            >
                <Stack.Screen name="Home" component={HomeScreen} options={{
                    title:
                        'My Notes'
                }} />
                <Stack.Screen name="AddNote" component={AddNoteScreen} options={{
                    title: 'Add Note'
                }} />
                <Stack.Screen name="EditNote" component={EditNoteScreen} options={{
                    title: 'Edit Note'
                }} />
            </Stack.Navigator>
        </NavigationContainer>
    );
};
export default Navigation;