
import { StyleSheet } from 'react-native';

export const colors = {
    primary: '#007AFF',
    background: '#F2F2F7',
    white: '#FFFFFF',
    gray: '#8E8E93',
    danger: '#FF3B30',
    placeholder: '#C7C7CC',
};

export const globalStyles = StyleSheet.create({
    title: { fontSize: 18, fontWeight: '600', color: colors.gray },
    subtitle: { fontSize: 16, fontWeight: '500', color: colors.gray },
    body: { fontSize: 14, fontWeight: '400', color: colors.gray },
    caption: { fontSize: 12, fontWeight: '400', color: colors.gray },
    input: {
        backgroundColor: colors.white,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: '#D1D1D6',
        padding: 10,
        fontSize: 16,
    },
    button: { backgroundColor: colors.primary, padding: 10, borderRadius: 8 },
    buttonText: {
        color: colors.white, fontSize: 16, fontWeight: '600',
        textAlign: 'center'
    },
    errorText: { color: colors.danger, fontSize: 12 },
    shadow: {
        shadowColor: '#000', shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2, shadowRadius: 4, elevation: 5
    },
}); 