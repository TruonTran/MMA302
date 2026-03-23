import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert } from 'react native';
import { colors, globalStyles } from '../styles';
const NoteItem = ({ note, onPress, onDelete }) => {
    const handleDelete = () => {
        Alert.alert(
            'Confirm Delete',
            'Are you sure you want to delete this note?',
            [
                { text: 'Cancel', style: 'cancel' },
                {
                    text: 'Delete', style: 'destructive', onPress: () =>
                        onDelete(note.id)
                },
            ]
        );
    };
    return (
        <TouchableOpacity style={styles.container} onPress={onPress}>
            <View style={styles.content}>
                <Text style={styles.title} numberOfLines={1}>{note.title}</Text>
                <Text style={styles.contentText}
                    numberOfLines={2}>{note.content}</Text>
                <Text style={styles.date}>{new
                    Date(note.updatedAt).toLocaleDateString()}</Text>
                <TouchableOpacity style={styles.deleteButton} onPress={handleDelete}>
                    <Text style={styles.deleteButtonText}>×</Text>
                </TouchableOpacity>
            </View>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    container: {
        backgroundColor: colors.white,
        margin: 10,
        borderRadius: 8,
        ...globalStyles.shadow,
    },
    content: {
        padding: 15,
    },
    title: {
        ...globalStyles.title,
        marginBottom: 5,
    },
    contentText: {
        ...globalStyles.body,
        color: colors.gray,
        marginBottom: 5,
    },
    date: {
        ...globalStyles.caption,
        color: colors.gray,
    },
    deleteButton: {
        position: 'absolute',
        top: 10,
        right: 10,
        backgroundColor: colors.danger,
        borderRadius: 12,
        width: 24,
        height: 24,
        alignItems: 'center',
        justifyContent: 'center',
    },
    deleteButtonText: {
        color: colors.white,
        fontSize: 16,
        fontWeight: 'bold',
    },
});

export default NoteItem; 