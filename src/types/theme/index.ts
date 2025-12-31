export type ThemeMode = 'light' | 'dark' | 'system';

export interface ThemeColors {
  // Background colors
  background: string;
  surface: string;
  card: string;
  
  // Text colors
  text: string;
  textSecondary: string;
  textTertiary: string;
  
  // Primary colors
  primary: string;
  primaryDark: string;
  primaryLight: string;
  
  // Accent colors
  accent: string;
  accentDark: string;
  accentLight: string;
  
  // Status colors
  success: string;
  warning: string;
  error: string;
  info: string;
  
  // Border and divider
  border: string;
  divider: string;
  
  // Interactive elements
  button: string;
  buttonText: string;
  buttonSecondary: string;
  buttonSecondaryText: string;
  
  // Overlay
  overlay: string;
  
  // Coin system colors (for future use)
  coin: string;
  coinText: string;
}

export interface Theme {
  colors: ThemeColors;
  mode: ThemeMode;
  isDark: boolean;
}

export type CustomThemeColors = {
  textColor?: string;
  primaryColor?: string;
  secondaryColor?: string;
  tabBarIconInactiveColor?: string;
  tabBarIconActiveColor?: string;
  tabBarIconActiveBgColor?: string;
};


export interface ThemeContextType {
  theme: Theme;
  themeMode: ThemeMode;
  setThemeMode: (mode: ThemeMode) => void;
  toggleTheme: () => void;
  isDark: boolean;
  navigationTheme?: any; // React Navigation theme
  variant?: 'light' | 'dark';
  customColors: CustomThemeColors;
  setCustomColors: (colors: CustomThemeColors) => void;
  resetCustomColors: () => void;
  tabBarIconColor?: string;
  tabBarIconActiveColor?: string;
}

