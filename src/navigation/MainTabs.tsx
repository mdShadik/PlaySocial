import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { useTheme } from '../context/ThemeContext';
import { FeedScreen } from '../screens/FeedScreen';
import { VoiceScreen } from '../screens/VoiceScreen';
import { PlayScreen } from '../screens/PlayScreen';
import { MeScreen } from '../screens/MeScreen';
import { MainTabParamList } from './types';
import { Paths } from './paths';

const Tab = createBottomTabNavigator<MainTabParamList>();

export const MainTabs: React.FC = () => {
  const { theme, isDark } = useTheme();

  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: theme.colors.primary,
        tabBarInactiveTintColor: theme.colors.textSecondary,
        tabBarStyle: {
          backgroundColor: theme.colors.surface,
          borderTopColor: theme.colors.border,
          borderTopWidth: 1,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '600',
        },
      }}
    >
      <Tab.Screen
        name={Paths.Feed}
        component={FeedScreen}
        options={{
          title: 'Feed',
          tabBarLabel: 'Feed',
        }}
      />
      <Tab.Screen
        name={Paths.Voice}
        component={VoiceScreen}
        options={{
          title: 'Voice',
          tabBarLabel: 'Voice',
        }}
      />
      <Tab.Screen
        name={Paths.Play}
        component={PlayScreen}
        options={{
          title: 'Play',
          tabBarLabel: 'Play',
        }}
      />
      <Tab.Screen
        name={Paths.Me}
        component={MeScreen}
        options={{
          title: 'Me',
          tabBarLabel: 'Me',
        }}
      />
    </Tab.Navigator>
  );
};

