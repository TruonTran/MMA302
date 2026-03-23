import React from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';

const TaskList = ({ tasks, onEdit, onDelete }) => {

    const renderItem = ({ item }) => (
        <View style={styles.card}>

            <Text style={styles.taskTitle}>{item.title}</Text>

            <Text style={styles.description}>{item.description}</Text>

            <Text style={styles.date}>Due: {item.dueDate}</Text>

            <View style={styles.actions}>

                <TouchableOpacity
                    style={[styles.button, styles.edit]}
                    onPress={() => onEdit(item)}
                >
                    <Text style={styles.buttonText}>Edit</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={[styles.button, styles.delete]}
                    onPress={() => onDelete(item.id)}
                >
                    <Text style={styles.buttonText}>Delete</Text>
                </TouchableOpacity>

            </View>

        </View>
    );

    return (
        <FlatList
            data={tasks}
            keyExtractor={(item) => item.id.toString()}
            renderItem={renderItem}
        />
    );
};

const styles = StyleSheet.create({

    card: {
        backgroundColor: "#fff",
        padding: 16,
        borderRadius: 15,
        marginBottom: 12,
        elevation: 3
    },

    taskTitle: {
        fontSize: 18,
        fontWeight: "bold"
    },

    description: {
        marginTop: 5,
        color: "#555"
    },

    date: {
        marginTop: 6,
        fontStyle: "italic",
        color: "#888"
    },

    actions: {
        flexDirection: "row",
        justifyContent: "space-between",
        marginTop: 12
    },

    button: {
        paddingVertical: 8,
        paddingHorizontal: 18,
        borderRadius: 8
    },

    edit: {
        backgroundColor: "#2196F3"
    },

    delete: {
        backgroundColor: "#f44336"
    },

    buttonText: {
        color: "white",
        fontWeight: "bold"
    }

});

export default TaskList;