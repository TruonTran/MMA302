import React from 'react';
import { ThemeProvider } from './ThemeContext';
import App from './App';
export default function AppWrapper() {
    return (
        <ThemeProvider>
            <App />
        </ThemeProvider>
    );
}