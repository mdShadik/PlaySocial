import React, { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react';
import { Appearance } from 'react-native';
import { DefaultTheme, DarkTheme } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { ThemeMode, ThemeContextType, Theme } from '../types/theme';
import { lightThemeColors, darkThemeColors } from '../config/theme/colors';

const THEME_STORAGE_KEY = '@socioplay:theme_mode';

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

const getThemeColors = (isDark: boolean) => {
  return isDark ? darkThemeColors : lightThemeColors;
};

const getSystemTheme = (): boolean => {
  const systemColorScheme = Appearance.getColorScheme();
  return systemColorScheme === 'dark';
};

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [themeMode, setThemeModeState] = useState<ThemeMode>('dark'); // Default to dark mode
  const [systemIsDark, setSystemIsDark] = useState<boolean>(getSystemTheme());

  // Load saved theme preference
  useEffect(() => {
    const loadTheme = async () => {
      try {
        const savedTheme = await AsyncStorage.getItem(THEME_STORAGE_KEY);
        if (savedTheme && (savedTheme === 'light' || savedTheme === 'dark' || savedTheme === 'system')) {
          setThemeModeState(savedTheme as ThemeMode);
        }
        // If no saved theme, default to dark (already set in useState)
      } catch (error) {
        console.error('Error loading theme preference:', error);
      }
    };

    loadTheme();
  }, []);

  // Listen to system theme changes
  useEffect(() => {
    const subscription = Appearance.addChangeListener(({ colorScheme }) => {
      setSystemIsDark(colorScheme === 'dark');
    });

    return () => subscription.remove();
  }, []);

  // Save theme preference
  const setThemeMode = useCallback(async (mode: ThemeMode) => {
    try {
      await AsyncStorage.setItem(THEME_STORAGE_KEY, mode);
      setThemeModeState(mode);
    } catch (error) {
      console.error('Error saving theme preference:', error);
    }
  }, []);

  // Toggle between light and dark (skips system)
  const toggleTheme = useCallback(() => {
    const currentIsDark = themeMode === 'system' 
      ? systemIsDark 
      : themeMode === 'dark';
    
    setThemeMode(currentIsDark ? 'light' : 'dark');
  }, [themeMode, systemIsDark, setThemeMode]);

  // Determine if we should use dark theme
  const isDark = themeMode === 'system' ? systemIsDark : themeMode === 'dark';
  
  // Get current theme colors
  const colors = getThemeColors(isDark);

  const theme: Theme = {
    colors,
    mode: themeMode,
    isDark,
  };

  // Create navigation theme
  const navigationTheme = useMemo(() => {
    const baseTheme = isDark ? DarkTheme : DefaultTheme;
    return {
      ...baseTheme,
      colors: {
        ...baseTheme.colors,
        primary: theme.colors.primary,
        background: theme.colors.background,
        card: theme.colors.surface,
        text: theme.colors.text,
        border: theme.colors.border,
        notification: theme.colors.accent,
      },
    };
  }, [isDark, theme.colors]);

  const value: ThemeContextType = {
    theme,
    themeMode,
    setThemeMode,
    toggleTheme,
    isDark,
    navigationTheme,
  } as ThemeContextType;

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
};

export const useTheme = (): ThemeContextType => {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

