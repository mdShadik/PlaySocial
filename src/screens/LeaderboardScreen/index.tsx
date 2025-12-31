import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useTheme } from '../../context/ThemeContext';
import { useResponsive } from '../../hooks/useResponsive';
import { rSpacing, rFontSize } from '../../utils/responsive';
import type { RootScreenProps } from '../../navigation/types';
import { Paths } from '../../navigation/paths';

export const LeaderboardScreen: React.FC<RootScreenProps<Paths.Leaderboard>> = () => {
  const { theme } = useTheme();
  const deviceInfo = useResponsive();

  const styles = createStyles(theme, deviceInfo);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Leaderboard</Text>
      <Text style={styles.subtitle}>Coming soon...</Text>
    </View>
  );
};

const createStyles = (theme: any, deviceInfo: any) => StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: rSpacing(20, 40, 60, deviceInfo.deviceType),
    backgroundColor: theme.colors.background,
  },
  title: {
    fontSize: rFontSize(24, 32, 40, deviceInfo.deviceType),
    fontWeight: 'bold',
    marginBottom: rSpacing(10, 16, 20, deviceInfo.deviceType),
    color: theme.colors.text,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: rFontSize(16, 18, 20, deviceInfo.deviceType),
    color: theme.colors.textSecondary,
    textAlign: 'center',
  },
});

