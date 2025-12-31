import React, { useEffect } from 'react';
import { StatusBar } from 'react-native';
import { ThemeProvider, useTheme } from './src/context/ThemeContext';
import { AuthProvider, useAuth } from './src/context/AuthContext';
import { AuthScreen } from './src/screens/AuthScreen';
import { HomeScreen } from './src/screens/HomeScreen';
import { configureGoogleSignIn } from './src/config/google';

// Configure Google Sign-In when app starts
configureGoogleSignIn();

const AppContent: React.FC = () => {
  const { isAuthenticated, isLoading } = useAuth();
  const { isDark, theme } = useTheme();

  if (isLoading) {
    return null; // Or your loading component
  }

  return (
    <>
      <StatusBar 
        barStyle={isDark ? 'light-content' : 'dark-content'} 
        backgroundColor={theme.colors.background}
      />
      {isAuthenticated ? <HomeScreen /> : <AuthScreen />}
    </>
  );
};

const App: React.FC = () => {
  return (
    <ThemeProvider>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </ThemeProvider>
  );
};

export default App;
