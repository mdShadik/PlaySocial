import type { RootStackParamList } from './types';
import { useEffect, useRef, useState } from 'react';
import { NavigationContainer, type NavigationContainerRef } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Paths } from './paths';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';
import { authService } from '../services/auth';
import { AuthScreen } from '../screens/AuthScreen';
import { MainTabs } from './MainTabs';

const Stack = createStackNavigator<RootStackParamList>();

const PRIVATE_ROUTES = [Paths.Feed, Paths.Voice, Paths.Play, Paths.Me];

const PUBLIC_AUTH_ROUTES = [Paths.Login];

function ApplicationNavigator() {
  const { navigationTheme, isDark } = useTheme();
  const { isAuthenticated } = useAuth();
  const navigationRef = useRef<NavigationContainerRef<RootStackParamList>>(null);
  const [isReady, setIsReady] = useState(false);
  const [initialRoute, setInitialRoute] = useState<Paths>(Paths.Landing);

  useEffect(() => {
    // Check authentication status on mount
    const checkAuth = async () => {
      try {
        await authService.checkAuth();
        const authenticated = authService.isAuthenticated();
        setInitialRoute(authenticated ? 'MainTabs' as Paths : Paths.Landing);
      } catch (error) {
        console.error('Auth check failed:', error);
        setInitialRoute(Paths.Landing);
      } finally {
        setIsReady(true);
      }
    };

    checkAuth();
  }, []);

  // Redirect to Feed after successful login
  useEffect(() => {
    if (!isReady || !navigationRef.current) {
      return;
    }

    if (isAuthenticated) {
      const state = navigationRef.current?.getRootState();
      const currentRoute = state?.routes[state.index]?.name;
      
      // If user is authenticated and on auth screens, redirect to Feed
      if (currentRoute === Paths.Landing || currentRoute === Paths.Login) {
        navigationRef.current?.reset({
          index: 0,
          routes: [{ name: 'MainTabs' }],
        });
      }
    } else {
      // If user is not authenticated and on protected routes, redirect to Login
      const state = navigationRef.current?.getRootState();
      const currentRoute = state?.routes[state.index]?.name;
      
      if (currentRoute === 'MainTabs') {
        navigationRef.current?.reset({
          index: 0,
          routes: [{ name: Paths.Login }],
        });
      }
    }
  }, [isAuthenticated, isReady]);

  // Protect routes on navigation state changes
  useEffect(() => {
    if (!isReady || !navigationRef.current) {
      return;
    }

    const unsubscribe = navigationRef.current.addListener('state', () => {
      const state = navigationRef.current?.getRootState();
      if (!state) return;

      const currentRoute = state.routes[state.index]?.name as string;

      // Protect private routes - redirect to login if not authenticated
      if (currentRoute === 'MainTabs' && !isAuthenticated) {
        navigationRef.current?.reset({
          index: 0,
          routes: [{ name: Paths.Login }],
        });
        return;
      }

      // Redirect authenticated users away from auth routes (but allow Landing)
      if (PUBLIC_AUTH_ROUTES.includes(currentRoute as Paths) && isAuthenticated) {
        navigationRef.current?.reset({
          index: 0,
          routes: [{ name: 'MainTabs' }],
        });
      }
    });

    return unsubscribe;
  }, [isReady, isAuthenticated]);

  if (!isReady) {
    // You can add a loading screen here
    return null;
  }

  return (
    <SafeAreaProvider>
      <NavigationContainer ref={navigationRef} theme={navigationTheme}>
        <Stack.Navigator
          key={isDark ? 'dark' : 'light'}
          screenOptions={{ headerShown: false }}
          initialRouteName={initialRoute === 'MainTabs' ? 'MainTabs' : initialRoute as keyof RootStackParamList}
        >
          <Stack.Screen component={AuthScreen} name={Paths.Landing} />
          <Stack.Screen component={AuthScreen} name={Paths.Login} />
          <Stack.Screen component={MainTabs} name="MainTabs" />
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}

export default ApplicationNavigator;

