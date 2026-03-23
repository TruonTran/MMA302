import React, { useEffect, useState } from 'react';
import { View, TextInput, StyleSheet, TouchableOpacity, Text } from 'react-native';

import TaskForm from '../components/TaskForm';
import TaskList from '../components/TaskList';

import { initDatabase, getTasks, addTask, updateTask, deleteTask, searchTasks }
    from '../database/Database';

const HomeScreen = () => {

    const [tasks, setTasks] = useState([]);
    const [editingTask, setEditingTask] = useState(null);
    const [searchQuery, setSearchQuery] = useState('');

    useEffect(() => {
        const init = async () => {
            await initDatabase();
            await updateTaskList();
        };
        init();
    }, []);

    const updateTaskList = async () => {
        await getTasks((data) => {
            setTasks(data);
        });
    };

    const handleSave = async (task) => {

        if (editingTask) {
            await updateTask(
                editingTask.id,
                task.title,
                task.description,
                task.dueDate,
                updateTaskList
            );
        } else {
            await addTask(
                task.title,
                task.description,
                task.dueDate,
                updateTaskList
            );
        }

        setEditingTask(null);
    };

    const handleSearch = async () => {
        if (searchQuery.trim() !== '') {
            await searchTasks(searchQuery, (data) => {
                setTasks(data);
            });
        } else {
            await updateTaskList();
        }
    };

    return (
        <View style={styles.container}>

            {/* Search Section */}
            <View style={styles.searchContainer}>
                <TextInput
                    style={styles.searchInput}
                    placeholder="Search tasks..."
                    value={searchQuery}
                    onChangeText={setSearchQuery}
                />

                <TouchableOpacity
                    style={styles.searchButton}
                    onPress={handleSearch}
                >
                    <Text style={styles.searchText}>Search</Text>
                </TouchableOpacity>
            </View>

            {/* Form */}
            <TaskForm task={editingTask} onSave={handleSave} />

            {/* List */}
            <TaskList
                tasks={tasks}
                onEdit={setEditingTask}
                onDelete={(id) => deleteTask(id, updateTaskList)}
            />

        </View>
    );

};

const styles = StyleSheet.create({

    container: {
        flex: 1,
        padding: 60,
        backgroundColor: "#f2f2f2"
    },

    searchContainer: {
        flexDirection: "row",
        marginBottom: 15
    },

    searchInput: {
        flex: 1,
        backgroundColor: "#fff",
        borderRadius: 10,
        paddingHorizontal: 12,
        borderWidth: 1,
        borderColor: "#ddd"
    },

    searchButton: {
        backgroundColor: "#2196F3",
        marginLeft: 10,
        paddingHorizontal: 20,
        justifyContent: "center",
        borderRadius: 10
    },

    searchText: {
        color: "white",
        fontWeight: "bold"
    }

});

export default HomeScreen;