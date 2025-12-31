import React, { useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Platform } from 'react-native';
import { BlurView } from '@react-native-community/blur';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
  interpolate,
  Extrapolation,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { useTheme } from '../../../context/ThemeContext';
import { useResponsive } from '../../../hooks/useResponsive';
import { rSpacing, rFontSize, rValue } from '../../../utils/responsive';

const AnimatedTouchable = Animated.createAnimatedComponent(TouchableOpacity);

export const AnimatedTabBar: React.FC<BottomTabBarProps> = ({
  state,
  descriptors,
  navigation,
}) => {
  const { theme, tabBarIconColor, tabBarIconActiveColor } = useTheme();
  const deviceInfo = useResponsive();
  const insets = useSafeAreaInsets();
  const translateX = useSharedValue(0);
  const scaleValues = state.routes.map(() => useSharedValue(1));
  const [tabLayouts, setTabLayouts] = React.useState<{ x: number; width: number }[]>([]);

  const styles = createStyles(theme, deviceInfo, insets);

  useEffect(() => {
    // Animate sliding indicator when layout is ready
    if (tabLayouts.length === state.routes.length) {
      const currentIndex = state.index;
      const targetTab = tabLayouts[currentIndex];
      if (targetTab) {
        translateX.value = withSpring(targetTab.x, {
          damping: 15,
          stiffness: 150,
          mass: 0.8,
        });
      }
    }
  }, [state.index, tabLayouts]);

  useEffect(() => {
    // Animate icon scales
    scaleValues.forEach((scale, index) => {
      scale.value = withSpring(index === state.index ? 1.15 : 1, {
        damping: 12,
        stiffness: 200,
      });
    });
  }, [state.index]);

  const indicatorStyle = useAnimatedStyle(() => {
    return {
      transform: [{ translateX: translateX.value }],
    };
  });

  const onTabLayout = (index: number, event: any) => {
    const { x, width } = event.nativeEvent.layout;
    setTabLayouts((prev) => {
      const newLayouts = [...prev];
      newLayouts[index] = { x, width };
      return newLayouts;
    });
  };

  const getIconScaleStyle = (index: number) => {
    return useAnimatedStyle(() => {
      return {
        transform: [{ scale: scaleValues[index].value }],
      };
    });
  };

  const getIconOpacityStyle = (index: number, isFocused: boolean) => {
    return useAnimatedStyle(() => {
      const opacity = isFocused ? 1 : 0.6;
      return {
        opacity: withTiming(opacity, { duration: 200 }),
      };
    });
  };

  return (
    <View style={styles.container}>
      {/* Glass Effect Background */}
      {Platform.OS === 'ios' ? (
        <BlurView
          style={styles.blurView}
          blurType={theme.isDark ? 'dark' : 'light'}
          blurAmount={20}
          reducedTransparencyFallbackColor={theme.colors.surface}
        />
      ) : (
        <View
          style={[
            styles.blurView,
            {
              backgroundColor: theme.isDark
                ? 'rgba(28, 28, 30, 0.8)'
                : 'rgba(255, 255, 255, 0.8)',
            },
          ]}
        />
      )}

      {/* Sliding Indicator */}
      {tabLayouts.length === state.routes.length && tabLayouts[state.index] && (
        <Animated.View
          style={[
            styles.indicator,
            {
              width: tabLayouts[state.index].width,
              backgroundColor: tabBarIconActiveColor || theme.colors.primary,
            },
            indicatorStyle,
          ]}
        />
      )}

      {/* Tab Buttons */}
      <View style={styles.tabsContainer}>
        {state.routes.map((route, index) => {
          const { options } = descriptors[route.key];
          const label =
            options.tabBarLabel !== undefined
              ? options.tabBarLabel
              : options.title !== undefined
              ? options.title
              : route.name;

          const isFocused = state.index === index;

          const onPress = () => {
            const event = navigation.emit({
              type: 'tabPress',
              target: route.key,
              canPreventDefault: true,
            });

            if (!isFocused && !event.defaultPrevented) {
              navigation.navigate(route.name);
            }
          };

          const onLongPress = () => {
            navigation.emit({
              type: 'tabLongPress',
              target: route.key,
            });
          };

          const iconScaleStyle = getIconScaleStyle(index);
          const iconOpacityStyle = getIconOpacityStyle(index, isFocused);

          return (
            <AnimatedTouchable
              key={route.key}
              accessibilityRole="button"
              accessibilityState={isFocused ? { selected: true } : {}}
              accessibilityLabel={options.tabBarAccessibilityLabel}
              testID={options.tabBarTestID}
              onPress={onPress}
              onLongPress={onLongPress}
              onLayout={(event) => onTabLayout(index, event)}
              style={[styles.tabButton]}
              activeOpacity={0.7}
            >
              <Animated.View style={[styles.iconContainer, iconScaleStyle, iconOpacityStyle]}>
                {options.tabBarIcon &&
                  options.tabBarIcon({
                    focused: isFocused,
                    color: isFocused
                      ? tabBarIconActiveColor || theme.colors.primary
                      : tabBarIconColor || theme.colors.textSecondary,
                    size: rValue(24, 26, 28, deviceInfo.deviceType),
                  })}
              </Animated.View>
              <Animated.Text
                style={[
                  styles.label,
                  {
                    color: isFocused
                      ? tabBarIconActiveColor || theme.colors.primary
                      : tabBarIconColor || theme.colors.textSecondary,
                  },
                  iconOpacityStyle,
                ]}
              >
                {label}
              </Animated.Text>
            </AnimatedTouchable>
          );
        })}
      </View>
    </View>
  );
};

const createStyles = (theme: any, deviceInfo: any, insets: any) =>
  StyleSheet.create({
    container: {
      position: 'absolute',
      bottom: 0,
      left: 0,
      right: 0,
      height: rValue(60, 70, 80, deviceInfo.deviceType) + insets.bottom,
      paddingBottom: insets.bottom,
      overflow: 'hidden',
    },
    blurView: {
      ...StyleSheet.absoluteFillObject,
      borderTopWidth: 1,
      borderTopColor: theme.isDark
        ? 'rgba(255, 255, 255, 0.1)'
        : 'rgba(0, 0, 0, 0.1)',
    },
    tabsContainer: {
      flexDirection: 'row',
      height: rValue(60, 70, 80, deviceInfo.deviceType),
      alignItems: 'center',
      justifyContent: 'space-around',
      paddingHorizontal: rSpacing(8, 12, 16, deviceInfo.deviceType),
    },
    tabButton: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      paddingVertical: rSpacing(8, 10, 12, deviceInfo.deviceType),
    },
    iconContainer: {
      marginBottom: rSpacing(2, 4, 6, deviceInfo.deviceType),
    },
    label: {
      fontSize: rFontSize(10, 12, 14, deviceInfo.deviceType),
      fontWeight: '600',
      textAlign: 'center',
    },
    indicator: {
      position: 'absolute',
      bottom: insets.bottom + rValue(58, 68, 78, deviceInfo.deviceType),
      height: rValue(3, 4, 5, deviceInfo.deviceType),
      borderRadius: rValue(2, 3, 4, deviceInfo.deviceType),
      backgroundColor: theme.colors.primary,
      left: 0,
    },
  });

