import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Home, Mic, Gamepad2, User } from 'lucide-react-native';
import { useTheme } from '../context/ThemeContext';
import { FeedScreen } from '../screens/FeedScreen';
import { VoiceScreen } from '../screens/VoiceScreen';
import { PlayScreen } from '../screens/PlayScreen';
import { MeScreen } from '../screens/MeScreen';
import { MainTabParamList } from './types';
import { Paths } from './paths';

const Tab = createBottomTabNavigator<MainTabParamList>();

export const MainTabs: React.FC = () => {
  const { theme, tabBarIconColor, tabBarIconActiveColor } = useTheme();

  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: tabBarIconActiveColor || theme.colors.primary,
        tabBarInactiveTintColor: tabBarIconColor || theme.colors.textSecondary,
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
          tabBarIcon: ({ color, size }) => (
            <Home size={size} color={color} />
          ),
        }}
      />
      <Tab.Screen
        name={Paths.Voice}
        component={VoiceScreen}
        options={{
          title: 'Voice',
          tabBarLabel: 'Voice',
          tabBarIcon: ({ color, size }) => (
            <Mic size={size} color={color} />
          ),
        }}
      />
      <Tab.Screen
        name={Paths.Play}
        component={PlayScreen}
        options={{
          title: 'Play',
          tabBarLabel: 'Play',
          tabBarIcon: ({ color, size }) => (
            <Gamepad2 size={size} color={color} />
          ),
        }}
      />
      <Tab.Screen
        name={Paths.Me}
        component={MeScreen}
        options={{
          title: 'Me',
          tabBarLabel: 'Me',
          tabBarIcon: ({ color, size }) => (
            <User size={size} color={color} />
          ),
        }}
      />
    </Tab.Navigator>
  );
};

