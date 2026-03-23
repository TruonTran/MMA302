
import React from 'react';
import {
    View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView,
    KeyboardAvoidingView, Platform
} from 'react-native';
import { Formik } from 'formik';
import { NoteSchema } from '../utils/validation';
import { colors, globalStyles } from '../styles';

const NoteForm = ({ initialValues, onSubmit, submitButtonText, isLoading }) => {
    return (
        <KeyboardAvoidingView
            style={styles.container}
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        >
            <Formik
                initialValues={initialValues}
                validationSchema={NoteSchema}
                onSubmit={onSubmit}
            >
                {({ handleChange, handleBlur, handleSubmit, values, errors, touched,
                    isValid }) => (
                    <ScrollView style={styles.scrollView}
                        contentContainerStyle={styles.scrollContent}>
                        <View style={styles.form}>
                            <View style={styles.inputContainer}>
                                <Text style={styles.label}>Title</Text>
                                <TextInput
                                    style={[styles.input, touched.title && errors.title ?
                                        styles.inputError : null]}
                                    placeholder="Enter note title..."
                                    placeholderTextColor={colors.placeholder}
                                    value={values.title}
                                    onChangeText={handleChange('title')}
                                    onBlur={handleBlur('title')}
                                    maxLength={100}
                                />
                                {touched.title && errors.title && <Text
                                    style={styles.errorText}>{errors.title}</Text>}
                            </View>

                            <View style={styles.inputContainer}>
                                <Text style={styles.label}>Content</Text>
                                <TextInput
                                    style={[styles.textArea, touched.content && errors.content
                                        ? styles.inputError : null]}
                                    placeholder="Enter note content..."
                                    placeholderTextColor={colors.placeholder}
                                    value={values.content}
                                    onChangeText={handleChange('content')}
                                    onBlur={handleBlur('content')}
                                    multiline
                                    numberOfLines={10}
                                    maxLength={5000}
                                />
                                {touched.content && errors.content && <Text
                                    style={styles.errorText}>{errors.content}</Text>}
                            </View>

                            <TouchableOpacity
                                style={[styles.submitButton, !isValid || isLoading ?
                                    styles.submitButtonDisabled : null]}
                                onPress={handleSubmit}
                                disabled={!isValid || isLoading}
                            >
                                <Text style={styles.submitButtonText}>{isLoading ?
                                    'Saving...' : submitButtonText}</Text>
                            </TouchableOpacity>
                        </View>
                    </ScrollView>
                )}
            </Formik>
        </KeyboardAvoidingView>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: colors.background },
    scrollView: { flex: 1 },
    scrollContent: { flexGrow: 1 },
    form: { padding: 16, flex: 1 },
    inputContainer: { marginBottom: 20 },
    label: { ...globalStyles.subtitle, marginBottom: 8 },
    input: { ...globalStyles.input, minHeight: 50 },
    textArea: { ...globalStyles.input, minHeight: 200, paddingTop: 12 },
    inputError: { borderColor: colors.danger, borderWidth: 2 },
    errorText: { ...globalStyles.errorText, marginTop: 8 },
    submitButton: {
        ...globalStyles.button, paddingVertical: 15, borderRadius:
            8
    },
    submitButtonDisabled: { backgroundColor: colors.gray },
    submitButtonText: { ...globalStyles.buttonText, fontSize: 18 },
});

export default NoteForm; 