import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { Moon, Sun, Monitor, Check } from 'lucide-react-native';
import { useTheme } from '../../context/ThemeContext';
import { useAuth } from '../../context/AuthContext';
import { useResponsive } from '../../hooks/useResponsive';
import { rSpacing, rFontSize, rValue } from '../../utils/responsive';
import type { TabScreenProps } from '../../navigation/types';
import { Paths } from '../../navigation/paths';
import type { ThemeMode } from '../../types/theme';

export const MeScreen: React.FC<TabScreenProps<Paths.Me>> = () => {
  const { theme, themeMode, setThemeMode } = useTheme();
  const { user, signOut } = useAuth();
  const deviceInfo = useResponsive();

  const styles = createStyles(theme, deviceInfo);

  const themeOptions: { mode: ThemeMode; label: string; icon: React.ReactNode }[] = [
    {
      mode: 'dark',
      label: 'Dark Mode',
      icon: <Moon size={rValue(20, 24, 28, deviceInfo.deviceType)} color={theme.colors.text} />,
    },
    {
      mode: 'light',
      label: 'Light Mode',
      icon: <Sun size={rValue(20, 24, 28, deviceInfo.deviceType)} color={theme.colors.text} />,
    },
    {
      mode: 'system',
      label: 'System',
      icon: <Monitor size={rValue(20, 24, 28, deviceInfo.deviceType)} color={theme.colors.text} />,
    },
  ];

  return (
    <ScrollView 
      style={styles.container}
      contentContainerStyle={styles.scrollContent}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.content}>
        {/* Profile Section */}
        <View style={styles.profileSection}>
          <View style={styles.avatar} />
          <Text style={styles.name}>{user?.displayName || 'User'}</Text>
          <Text style={styles.email}>{user?.email}</Text>
        </View>

        {/* Settings Section */}
        <View style={styles.settingsSection}>
          <Text style={styles.sectionTitle}>Appearance</Text>
          
          <View style={styles.themeOptionsContainer}>
            {themeOptions.map((option) => {
              const isSelected = themeMode === option.mode;
              return (
                <TouchableOpacity
                  key={option.mode}
                  style={[
                    styles.themeOption,
                    isSelected && styles.themeOptionSelected,
                  ]}
                  onPress={() => setThemeMode(option.mode)}
                >
                  <View style={styles.themeOptionContent}>
                    <View style={styles.themeOptionIcon}>
                      {option.icon}
                    </View>
                    <Text style={[
                      styles.themeOptionLabel,
                      isSelected && styles.themeOptionLabelSelected,
                    ]}>
                      {option.label}
                    </Text>
                  </View>
                  {isSelected && (
                    <Check 
                      size={rValue(20, 24, 28, deviceInfo.deviceType)} 
                      color={theme.colors.primary} 
                    />
                  )}
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {/* Sign Out Button */}
        <TouchableOpacity style={styles.signOutButton} onPress={signOut}>
          <Text style={styles.signOutText}>Sign Out</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const createStyles = (theme: any, deviceInfo: any) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  scrollContent: {
    padding: rSpacing(20, 24, 32, deviceInfo.deviceType),
  },
  content: {
    width: '100%',
    maxWidth: rValue(400, 600, 800, deviceInfo.deviceType),
    alignSelf: 'center',
  },
  profileSection: {
    alignItems: 'center',
    marginBottom: rSpacing(32, 40, 48, deviceInfo.deviceType),
    paddingBottom: rSpacing(24, 32, 40, deviceInfo.deviceType),
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
  },
  avatar: {
    width: rValue(80, 120, 150, deviceInfo.deviceType),
    height: rValue(80, 120, 150, deviceInfo.deviceType),
    borderRadius: rValue(40, 60, 75, deviceInfo.deviceType),
    backgroundColor: theme.colors.primary,
    marginBottom: rSpacing(16, 20, 24, deviceInfo.deviceType),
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
    textAlign: 'center',
  },
  settingsSection: {
    marginBottom: rSpacing(32, 40, 48, deviceInfo.deviceType),
  },
  sectionTitle: {
    fontSize: rFontSize(18, 20, 22, deviceInfo.deviceType),
    fontWeight: '600',
    color: theme.colors.text,
    marginBottom: rSpacing(16, 20, 24, deviceInfo.deviceType),
  },
  themeOptionsContainer: {
    gap: rSpacing(8, 12, 16, deviceInfo.deviceType),
  },
  themeOption: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: theme.colors.surface,
    padding: rSpacing(16, 20, 24, deviceInfo.deviceType),
    borderRadius: rValue(12, 16, 20, deviceInfo.deviceType),
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  themeOptionSelected: {
    borderColor: theme.colors.primary,
    borderWidth: 2,
    backgroundColor: theme.colors.surface,
  },
  themeOptionContent: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  themeOptionIcon: {
    marginRight: rSpacing(12, 16, 20, deviceInfo.deviceType),
  },
  themeOptionLabel: {
    fontSize: rFontSize(16, 18, 20, deviceInfo.deviceType),
    color: theme.colors.text,
    fontWeight: '500',
  },
  themeOptionLabelSelected: {
    color: theme.colors.primary,
    fontWeight: '600',
  },
  signOutButton: {
    backgroundColor: theme.colors.error,
    paddingHorizontal: rSpacing(30, 40, 50, deviceInfo.deviceType),
    paddingVertical: rSpacing(12, 16, 20, deviceInfo.deviceType),
    borderRadius: rValue(8, 12, 16, deviceInfo.deviceType),
    alignItems: 'center',
    marginTop: rSpacing(16, 20, 24, deviceInfo.deviceType),
  },
  signOutText: {
    color: theme.colors.buttonText,
    fontSize: rFontSize(16, 18, 20, deviceInfo.deviceType),
    fontWeight: '600',
  },
});

