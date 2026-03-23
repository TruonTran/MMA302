import React, { useState, useEffect } from 'react';
import { View, TextInput, TouchableOpacity, Text, Alert, StyleSheet } from 'react-native';
import { validateTask } from '../utils/Validators';

const TaskForm = ({ task, onSave }) => {

    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [dueDate, setDueDate] = useState('');

    useEffect(() => {
        if (task) {
            setTitle(task.title);
            setDescription(task.description);
            setDueDate(task.dueDate);
        }
    }, [task]);

    const handleSave = () => {

        const error = validateTask(title, description, dueDate);

        if (error) {
            Alert.alert("Validation Error", error);
            return;
        }

        onSave({ title, description, dueDate });

        setTitle('');
        setDescription('');
        setDueDate('');
    };

    return (
        <View style={styles.container}>

            <Text style={styles.title}>Add / Update Task</Text>

            <TextInput
                style={styles.input}
                placeholder="Task Title"
                value={title}
                onChangeText={setTitle}
            />

            <TextInput
                style={styles.input}
                placeholder="Description"
                value={description}
                onChangeText={setDescription}
            />

            <TextInput
                style={styles.input}
                placeholder="Due Date"
                value={dueDate}
                onChangeText={setDueDate}
            />

            <TouchableOpacity style={styles.button} onPress={handleSave}>
                <Text style={styles.buttonText}>
                    {task ? "Update Task" : "Add Task"}
                </Text>
            </TouchableOpacity>

        </View>
    );
};

const styles = StyleSheet.create({

    container: {
        backgroundColor: "#fff",
        padding: 20,
        borderRadius: 15,
        marginBottom: 20,
        elevation: 4
    },

    title: {
        fontSize: 18,
        fontWeight: "bold",
        marginBottom: 10
    },

    input: {
        borderWidth: 1,
        borderColor: "#ddd",
        borderRadius: 10,
        padding: 12,
        marginBottom: 10,
        backgroundColor: "#f9f9f9"
    },

    button: {
        backgroundColor: "#4CAF50",
        padding: 14,
        borderRadius: 10,
        alignItems: "center"
    },

    buttonText: {
        color: "white",
        fontWeight: "bold",
        fontSize: 16
    }

});

export default TaskForm;