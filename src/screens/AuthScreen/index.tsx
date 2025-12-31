import React from 'react';
import { View, Text, StyleSheet, Alert } from 'react-native';
import { GoogleSignInButton } from '../../components/auth/GoogleSigninButton';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { useResponsive } from '../../hooks/useResponsive';
import { rSpacing, rFontSize, rValue } from '../../utils/responsive';
import type { RootScreenProps } from '../../navigation/types';
import { Paths } from '../../navigation/paths';

export const AuthScreen: React.FC<RootScreenProps<Paths.Login | Paths.Landing>> = () => {
  const { error, clearError } = useAuth();
  const { theme } = useTheme();
  const deviceInfo = useResponsive();

  const styles = createStyles(theme, deviceInfo);

  React.useEffect(() => {
    if (error) {
      Alert.alert('Authentication Error', error, [
        { text: 'OK', onPress: clearError }
      ]);
    }
  }, [error]);

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Welcome to Social Game App</Text>
        <Text style={styles.subtitle}>Sign in to get started</Text>
        
        <View style={styles.buttonContainer}>
          <GoogleSignInButton />
        </View>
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
    marginBottom: rSpacing(10, 16, 20, deviceInfo.deviceType),
    textAlign: 'center',
    color: theme.colors.text,
  },
  subtitle: {
    fontSize: rFontSize(16, 18, 20, deviceInfo.deviceType),
    color: theme.colors.textSecondary,
    marginBottom: rSpacing(40, 50, 60, deviceInfo.deviceType),
    textAlign: 'center',
  },
  buttonContainer: {
    width: '100%',
    maxWidth: rValue(300, 400, 500, deviceInfo.deviceType),
    alignItems: 'center',
  },
});
