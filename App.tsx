import React, { useEffect } from 'react';
import { StatusBar, useColorScheme } from 'react-native';
import { AuthProvider, useAuth } from './src/context/AuthContext';
import { AuthScreen } from './src/screens/AuthScreen';
import { HomeScreen } from './src/screens/HomeScreen';
import { configureGoogleSignIn } from './src/config/google';

// Configure Google Sign-In when app starts
configureGoogleSignIn();

const AppContent: React.FC = () => {
  const isDarkMode = useColorScheme() === 'dark';
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return null; // Or your loading component
  }

  return (
    <>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      {isAuthenticated ? <HomeScreen /> : <AuthScreen />}
    </>
  );
};

const App: React.FC = () => {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
};

export default App;
