import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  useMemo,
} from "react";
import { Appearance } from "react-native";
import { DefaultTheme, DarkTheme } from "@react-navigation/native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  ThemeMode,
  ThemeContextType,
  Theme,
  CustomThemeColors,
} from "../types/theme";
import { lightThemeColors, darkThemeColors } from "../config/theme/colors";

const THEME_STORAGE_KEY = "@socioplay:theme_mode";
const CUSTOM_COLORS_STORAGE_KEY = "@socioplay:custom_colors";

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

/* ---------------------------------------------------- */
/* Helpers */
/* ---------------------------------------------------- */

const getSystemTheme = (): boolean => {
  return Appearance.getColorScheme() === "dark";
};

const getThemeColors = (
  isDark: boolean,
  customColors?: CustomThemeColors
) => {
  const baseColors = isDark ? darkThemeColors : lightThemeColors;

  if (!customColors || Object.keys(customColors).length === 0) {
    return baseColors;
  }

  // Apply custom colors ONLY in dark mode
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

/* ---------------------------------------------------- */
/* Provider */
/* ---------------------------------------------------- */

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [themeMode, setThemeModeState] = useState<ThemeMode>("dark");
  const [systemIsDark, setSystemIsDark] = useState(getSystemTheme());
  const [customColors, setCustomColorsState] =
    useState<CustomThemeColors>({});

  /* ---------- Load stored theme ---------- */

  useEffect(() => {
    const loadTheme = async () => {
      try {
        const savedTheme = await AsyncStorage.getItem(THEME_STORAGE_KEY);
        if (savedTheme === "light" || savedTheme === "dark" || savedTheme === "system") {
          setThemeModeState(savedTheme);
        }

        const savedCustomColors = await AsyncStorage.getItem(
          CUSTOM_COLORS_STORAGE_KEY
        );
        if (savedCustomColors) {
          setCustomColorsState(JSON.parse(savedCustomColors));
        }
      } catch (e) {
        console.error("Theme load error:", e);
      }
    };

    loadTheme();
  }, []);

  /* ---------- Listen system theme ---------- */

  useEffect(() => {
    const sub = Appearance.addChangeListener(({ colorScheme }) => {
      setSystemIsDark(colorScheme === "dark");
    });
    return () => sub.remove();
  }, []);

  /* ---------- Theme mode ---------- */

  const setThemeMode = useCallback(async (mode: ThemeMode) => {
    await AsyncStorage.setItem(THEME_STORAGE_KEY, mode);
    setThemeModeState(mode);
  }, []);

  const toggleTheme = useCallback(() => {
    const dark =
      themeMode === "system" ? systemIsDark : themeMode === "dark";
    setThemeMode(dark ? "light" : "dark");
  }, [themeMode, systemIsDark, setThemeMode]);

  /* ---------- Custom colors ---------- */

  const setCustomColors = useCallback(async (colors: CustomThemeColors) => {
    await AsyncStorage.setItem(
      CUSTOM_COLORS_STORAGE_KEY,
      JSON.stringify(colors)
    );
    setCustomColorsState(colors);
  }, []);

  const resetCustomColors = useCallback(async () => {
    await AsyncStorage.removeItem(CUSTOM_COLORS_STORAGE_KEY);
    setCustomColorsState({});
  }, []);

  /* ---------- Derived theme ---------- */

  const isDark = themeMode === "system" ? systemIsDark : themeMode === "dark";
  const colors = getThemeColors(isDark, customColors);

  const theme: Theme = {
    colors,
    mode: themeMode,
    isDark,
  };

  /* ---------- Navigation theme ---------- */

  const navigationTheme = useMemo(() => {
    const base = isDark ? DarkTheme : DefaultTheme;
    return {
      ...base,
      colors: {
        ...base.colors,
        primary: colors.primary,
        background: colors.background,
        card: colors.surface,
        text: colors.text,
        border: colors.border,
        notification: colors.accent,
      },
    };
  }, [isDark, colors]);

  /* ---------------------------------------------------- */
  /* Tab Bar Colors (FINAL & SAFE) */
  /* ---------------------------------------------------- */

  const DEFAULT_TAB_ICON_INACTIVE = isDark ? "#8E8E93" : "#666666";
  const DEFAULT_TAB_ICON_ACTIVE = colors.primary;
  const DEFAULT_TAB_ICON_ACTIVE_BG = isDark ? "#0A84FF" : colors.primary;

  const tabBarIconInactiveColor =
    customColors.tabBarIconInactiveColor?.trim() ||
    DEFAULT_TAB_ICON_INACTIVE;

  const tabBarIconActiveColor =
    customColors.tabBarIconActiveColor?.trim() ||
    DEFAULT_TAB_ICON_ACTIVE;

  const tabBarIconActiveBgColor =
    customColors.tabBarIconActiveBgColor?.trim() ||
    DEFAULT_TAB_ICON_ACTIVE_BG;

  /* ---------- Context value ---------- */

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

    tabBarIconInactiveColor,
    tabBarIconActiveColor,
    tabBarIconActiveBgColor,
  };

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
};

/* ---------------------------------------------------- */
/* Hook */
/* ---------------------------------------------------- */

export const useTheme = (): ThemeContextType => {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error("useTheme must be used within ThemeProvider");
  }
  return ctx;
};
