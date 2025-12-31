import React, { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react';
import { Appearance } from 'react-native';
import { DefaultTheme, DarkTheme } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { ThemeMode, ThemeContextType, Theme, CustomThemeColors } from '../types/theme';
import { lightThemeColors, darkThemeColors } from '../config/theme/colors';

const THEME_STORAGE_KEY = '@socioplay:theme_mode';
const CUSTOM_COLORS_STORAGE_KEY = '@socioplay:custom_colors';

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

const getThemeColors = (isDark: boolean, customColors?: CustomThemeColors): ThemeColors => {
  const baseColors = isDark ? darkThemeColors : lightThemeColors;
  
  if (!customColors || Object.keys(customColors).length === 0) {
    return baseColors;
  }

  // Apply custom colors only in dark mode
  if (isDark) {
    return {
      ...baseColors,
      text: customColors.textColor ?? baseColors.text,
      primary: customColors.primaryColor ?? baseColors.primary,
      accent: customColors.secondaryColor ?? baseColors.accent,
    };
  }

  return baseColors;
};

const getSystemTheme = (): boolean => {
  const systemColorScheme = Appearance.getColorScheme();
  return systemColorScheme === 'dark';
};

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [themeMode, setThemeModeState] = useState<ThemeMode>('dark'); // Default to dark mode
  const [systemIsDark, setSystemIsDark] = useState<boolean>(getSystemTheme());
  const [customColors, setCustomColorsState] = useState<CustomThemeColors>({});

  // Load saved theme preference and custom colors
  useEffect(() => {
    const loadTheme = async () => {
      try {
        const savedTheme = await AsyncStorage.getItem(THEME_STORAGE_KEY);
        if (savedTheme && (savedTheme === 'light' || savedTheme === 'dark' || savedTheme === 'system')) {
          setThemeModeState(savedTheme as ThemeMode);
        }
        // If no saved theme, default to dark (already set in useState)

        // Load custom colors
        const savedCustomColors = await AsyncStorage.getItem(CUSTOM_COLORS_STORAGE_KEY);
        if (savedCustomColors) {
          try {
            const parsed = JSON.parse(savedCustomColors);
            setCustomColorsState(parsed);
          } catch (e) {
            console.error('Error parsing custom colors:', e);
          }
        }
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

  // Save custom colors
  const setCustomColors = useCallback(async (colors: CustomThemeColors) => {
    try {
      await AsyncStorage.setItem(CUSTOM_COLORS_STORAGE_KEY, JSON.stringify(colors));
      setCustomColorsState(colors);
    } catch (error) {
      console.error('Error saving custom colors:', error);
    }
  }, []);

  // Reset custom colors
  const resetCustomColors = useCallback(async () => {
    try {
      await AsyncStorage.removeItem(CUSTOM_COLORS_STORAGE_KEY);
      setCustomColorsState({});
    } catch (error) {
      console.error('Error resetting custom colors:', error);
    }
  }, []);

  // Determine if we should use dark theme
  const isDark = themeMode === 'system' ? systemIsDark : themeMode === 'dark';
  
  // Get current theme colors with custom overrides
  const colors = getThemeColors(isDark, customColors);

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
  }, [isDark, theme.colors, customColors]);

  // Get tab bar icon color (custom or default)
  const tabBarIconColor = customColors.tabBarIconColor || (isDark ? '#AEAEB2' : '#666666');
  
  // Get tab bar active icon color (custom or default to primary)
  const tabBarIconActiveColor = customColors.tabBarIconActiveColor || theme.colors.primary;

  const value: ThemeContextType = {
    theme,
    themeMode,
    setThemeMode,
    toggleTheme,
    isDark,
    navigationTheme,
    customColors,
    setCustomColors,
    resetCustomColors,
    tabBarIconColor,
    tabBarIconActiveColor,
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

