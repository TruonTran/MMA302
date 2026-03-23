import React, { useState } from 'react';
import { Alert, SafeAreaView } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { updateNote } from '../storage/notes';
import NoteForm from '../components/NoteForm';
import { colors } from '../styles';

const EditNoteScreen = () => {
    const navigation = useNavigation();
    const route = useRoute();
    const { note } = route.params;
    const [isLoading, setIsLoading] = useState(false);

    const initialValues = { title: note.title, content: note.content };

    const handleSubmit = async (values) => {
        setIsLoading(true);
        try {
            await updateNote({
                ...note, ...values, updatedAt: new
                    Date().toISOString()
            });
            Alert.alert('Success', 'Note updated', [
                { text: 'OK', onPress: () => navigation.goBack() },
            ]);
        } catch (error) {
            Alert.alert('Error', 'Failed to update note');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }}>
            <NoteForm
                initialValues={initialValues}
                onSubmit={handleSubmit}
                submitButtonText="Update Note"
                isLoading={isLoading}
            />
        </SafeAreaView>
    );
};

export default EditNoteScreen; 