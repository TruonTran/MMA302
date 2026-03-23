
import React from 'react';
import { StatusBar } from 'expo-status-bar';
import Navigation from './src/navigation';
import { colors } from './src/styles';

export default function App() {
  return (
    <>
      <StatusBar style="light" backgroundColor={colors.primary} />
      <Navigation />
    </>
  );
}