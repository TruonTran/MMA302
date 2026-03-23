
import React, { useState } from 'react';
import { Alert, SafeAreaView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { addNote } from '../storage/notes';
import NoteForm from '../components/NoteForm';
import { colors } from '../styles';

const AddNoteScreen = () => {
    const navigation = useNavigation();
    const [isLoading, setIsLoading] = useState(false);

    const initialValues = { title: '', content: '' };

    const handleSubmit = async (values) => {
        setIsLoading(true);
        try {
            await addNote(values);
            Alert.alert('Success', 'Note created', [
                { text: 'OK', onPress: () => navigation.goBack() },
            ]);
        } catch (error) {
            Alert.alert('Error', 'Failed to create note');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }}>
            <NoteForm
                initialValues={initialValues}
                onSubmit={handleSubmit}
                submitButtonText="Create Note"
                isLoading={isLoading}
            />
        </SafeAreaView>
    );
};

export default AddNoteScreen; 