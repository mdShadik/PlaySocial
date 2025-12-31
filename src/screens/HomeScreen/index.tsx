import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { useResponsive } from '../../hooks/useResponsive';
import { rSpacing, rFontSize, rValue } from '../../utils/responsive';
import type { RootScreenProps } from '../../navigation/types';
import { Paths } from '../../navigation/paths';

export const HomeScreen: React.FC<RootScreenProps<Paths.Home>> = () => {
  const { user, signOut } = useAuth();
  const { theme } = useTheme();
  const deviceInfo = useResponsive();

  const styles = createStyles(theme, deviceInfo);

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Welcome!</Text>
        
        {user?.photoURL && (
          <Image source={{ uri: user.photoURL }} style={styles.avatar} />
        )}
        
        <Text style={styles.name}>{user?.displayName || 'User'}</Text>
        <Text style={styles.email}>{user?.email}</Text>
        
        <TouchableOpacity style={styles.signOutButton} onPress={signOut}>
          <Text style={styles.signOutText}>Sign Out</Text>
        </TouchableOpacity>
      </View>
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
  content: {
    width: '100%',
    maxWidth: rValue(400, 600, 800, deviceInfo.deviceType),
    alignItems: 'center',
  },
  title: {
    fontSize: rFontSize(24, 32, 40, deviceInfo.deviceType),
    fontWeight: 'bold',
    marginBottom: rSpacing(20, 24, 32, deviceInfo.deviceType),
    color: theme.colors.text,
    textAlign: 'center',
  },
  avatar: {
    width: rValue(80, 120, 150, deviceInfo.deviceType),
    height: rValue(80, 120, 150, deviceInfo.deviceType),
    borderRadius: rValue(40, 60, 75, deviceInfo.deviceType),
    marginBottom: rSpacing(20, 24, 32, deviceInfo.deviceType),
  },
  name: {
    fontSize: rFontSize(20, 24, 28, deviceInfo.deviceType),
    fontWeight: '600',
    marginBottom: rSpacing(5, 8, 10, deviceInfo.deviceType),
    color: theme.colors.text,
    textAlign: 'center',
  },
  email: {
    fontSize: rFontSize(16, 18, 20, deviceInfo.deviceType),
    color: theme.colors.textSecondary,
    marginBottom: rSpacing(30, 40, 50, deviceInfo.deviceType),
    textAlign: 'center',
  },
  signOutButton: {
    backgroundColor: theme.colors.error,
    paddingHorizontal: rSpacing(30, 40, 50, deviceInfo.deviceType),
    paddingVertical: rSpacing(12, 16, 20, deviceInfo.deviceType),
    borderRadius: rValue(8, 12, 16, deviceInfo.deviceType),
    minWidth: rValue(120, 150, 180, deviceInfo.deviceType),
  },
  signOutText: {
    color: theme.colors.buttonText,
    fontSize: rFontSize(16, 18, 20, deviceInfo.deviceType),
    fontWeight: '600',
    textAlign: 'center',
  },
});
