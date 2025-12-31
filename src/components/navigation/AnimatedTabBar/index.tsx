import React, { useEffect, useState } from "react";
import { View, StyleSheet, TouchableOpacity, Platform } from "react-native";
import { BlurView } from "@react-native-community/blur";
import Svg, { Path } from "react-native-svg";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { BottomTabBarProps } from "@react-navigation/bottom-tabs";
import { useTheme } from "../../../context/ThemeContext";
import { useResponsive } from "../../../hooks/useResponsive";
import { rSpacing, rFontSize, rValue } from "../../../utils/responsive";

const AnimatedTouchable = Animated.createAnimatedComponent(TouchableOpacity);

const getValidColor = (color?: string, fallback = "#000") =>
  color && color.trim() ? color : fallback;

export const AnimatedTabBar: React.FC<BottomTabBarProps> = ({
  state,
  descriptors,
  navigation,
}) => {
  const {
    theme,
    tabBarIconInactiveColor,
    tabBarIconActiveColor,
    tabBarIconActiveBgColor,
  } = useTheme();
  const deviceInfo = useResponsive();
  const insets = useSafeAreaInsets();

  const primaryColor = getValidColor(theme.colors.primary, "#0A84FF");
  const inactiveColor = getValidColor(tabBarIconInactiveColor, "#AEAEB2");
  const activeColor = getValidColor(tabBarIconActiveColor, primaryColor);
  const activeBgColor = getValidColor(tabBarIconActiveBgColor, primaryColor);

  const scaleValues = state.routes.map(() => useSharedValue(1));
  const translateYValues = state.routes.map(() => useSharedValue(0));

  const [tabLayouts, setTabLayouts] = useState<
    { x: number; width: number; centerX: number }[]
  >([]);
  const [containerWidth, setContainerWidth] = useState(0);
  const [curvedPath, setCurvedPath] = useState("");

  const styles = createStyles(theme, deviceInfo, insets);

  /* ---------------- Icon Animation ---------------- */

  useEffect(() => {
    scaleValues.forEach((scale, i) => {
      scale.value = withSpring(i === state.index ? 1.3 : 1);
    });

    translateYValues.forEach((ty, i) => {
      ty.value = withSpring(
        i === state.index ? -rValue(18, 20, 22, deviceInfo.deviceType) : 0
      );
    });
  }, [state.index]);

  /* ---------------- Curved Path ---------------- */

  useEffect(() => {
    if (!containerWidth || tabLayouts.length !== state.routes.length) {
      setCurvedPath(`M 0 0 L ${containerWidth} 0`);
      return;
    }

    const current = tabLayouts[state.index];
    if (!current) return;

    const radius = rValue(50, 54, 58, deviceInfo.deviceType);
    const depth = rValue(28, 32, 36, deviceInfo.deviceType);

    const centerX = current.centerX;
    const leftX = centerX - radius;
    const rightX = centerX + radius;

    setCurvedPath(`
      M ${leftX} 0
      C ${leftX + radius * 0.25} 0,
        ${centerX - radius * 0.5} ${depth},
        ${centerX} ${depth}
      C ${centerX + radius * 0.5} ${depth},
        ${rightX - radius * 0.25} 0,
        ${rightX} 0
    `);
  }, [state.index, tabLayouts, containerWidth]);

  /* ---------------- Render Tabs ---------------- */

  const getIconStyle = (index: number) =>
    useAnimatedStyle(() => ({
      transform: [
        { scale: scaleValues[index].value },
        { translateY: translateYValues[index].value },
      ],
    }));

  const getOpacityStyle = (focused: boolean) =>
    useAnimatedStyle(() => ({
      opacity: withTiming(focused ? 1 : 0.6),
    }));

  const getBackgroundStyle = (focused: boolean) =>
    useAnimatedStyle(() => ({
      backgroundColor: withTiming(focused ? activeBgColor : "transparent"),
      shadowColor: focused ? activeBgColor : "transparent",
      shadowOffset: focused ? { width: 0, height: 6 } : { width: 0, height: 0 },
      shadowOpacity: focused ? 0.35 : 0,
      shadowRadius: focused ? 10 : 0,
      elevation: focused ? 10 : 0,
    }));

  return (
    <View
      style={styles.container}
      onLayout={(e) => setContainerWidth(e.nativeEvent.layout.width)}
    >
      {/* Background */}
      {Platform.OS === "ios" ? (
        <BlurView
          style={StyleSheet.absoluteFill}
          blurType={theme.isDark ? "dark" : "light"}
          blurAmount={20}
        />
      ) : (
        <View
          style={[
            StyleSheet.absoluteFill,
            {
              backgroundColor: theme.isDark
                ? "rgba(28,28,30,0.85)"
                : "rgba(255,255,255,0.85)",
            },
          ]}
        />
      )}

      {/* Curved Border */}
      <Svg
        width={containerWidth}
        height={rValue(28, 32, 36, deviceInfo.deviceType)}
        style={styles.curvedBorder}
      >
        <Path
          d={curvedPath}
          fill="none"
          stroke={theme.isDark ? "rgba(255,255,255,0.15)" : "rgba(0,0,0,0.15)"}
          strokeWidth={1.2}
        />
      </Svg>

      {/* Tabs */}
      <View style={styles.tabsContainer}>
        {state.routes.map((route, index) => {
          const { options } = descriptors[route.key];
          const isFocused = state.index === index;

          return (
            <AnimatedTouchable
              key={route.key}
              onPress={() => navigation.navigate(route.name)}
              onLayout={(e) => {
                const { x, width } = e.nativeEvent.layout;
                setTabLayouts((prev) => {
                  const next = [...prev];
                  next[index] = { x, width, centerX: x + width / 2 };
                  return next;
                });
              }}
              style={styles.tabButton}
            >
              <Animated.View
                style={[
                  styles.iconContainer,
                  styles.activeIconWrapper,
                  getIconStyle(index),
                  getOpacityStyle(isFocused),
                  getBackgroundStyle(isFocused),
                ]}
              >
                {options.tabBarIcon?.({
                  focused: isFocused,
                  color: isFocused ? activeColor : inactiveColor,
                  size: rValue(24, 26, 28, deviceInfo.deviceType),
                })}
              </Animated.View>

              <Animated.Text
                style={[
                  styles.label,
                  { color: isFocused ? activeColor : inactiveColor },
                  getOpacityStyle(isFocused),
                ]}
              >
                {options.title ?? route.name}
              </Animated.Text>
            </AnimatedTouchable>
          );
        })}
      </View>
    </View>
  );
};

/* ---------------- Styles ---------------- */

const createStyles = (theme: any, deviceInfo: any, insets: any) =>
  StyleSheet.create({
    container: {
      position: "absolute",
      bottom: 0,
      left: 0,
      right: 0,
      height: rValue(64, 72, 80, deviceInfo.deviceType) + insets.bottom,
      paddingBottom: insets.bottom,
      overflow: "visible",
    },
    curvedBorder: {
      position: "absolute",
      top: rValue(6, 8, 10, deviceInfo.deviceType),
      left: 0,
    },
    tabsContainer: {
      flexDirection: "row",
      height: rValue(64, 72, 80, deviceInfo.deviceType),
      alignItems: "center",
      justifyContent: "space-around",
      overflow: "visible",
    },
    tabButton: {
      flex: 1,
      alignItems: "center",
      justifyContent: "center",
    },
    iconContainer: {
      marginBottom: 4,
      alignItems: "center",
      justifyContent: "center",
    },
    label: {
      fontSize: rFontSize(10, 12, 14, deviceInfo.deviceType),
      fontWeight: "600",
    },
    activeIconWrapper: {
      padding: rValue(10, 12, 14, deviceInfo.deviceType),
      borderRadius: 999,
    },
  });
