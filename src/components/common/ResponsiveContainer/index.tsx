import React from 'react';
import { View, ViewStyle, StyleSheet } from 'react-native';
import { useResponsive } from '../../../hooks/useResponsive';
import { rSpacing, rValue } from '../../../utils/responsive';

interface ResponsiveContainerProps {
  children: React.ReactNode;
  style?: ViewStyle;
  maxWidth?: {
    phone?: number;
    tablet?: number;
    desktop?: number;
  };
  padding?: {
    phone?: number;
    tablet?: number;
    desktop?: number;
  };
  centered?: boolean;
}

export const ResponsiveContainer: React.FC<ResponsiveContainerProps> = ({
  children,
  style,
  maxWidth,
  padding,
  centered = true,
}) => {
  const deviceInfo = useResponsive();

  const containerStyle = StyleSheet.create({
    container: {
      width: '100%',
      maxWidth: maxWidth
        ? rValue(
            maxWidth.phone ?? 400,
            maxWidth.tablet ?? 600,
            maxWidth.desktop ?? 800,
            deviceInfo.deviceType
          )
        : undefined,
      padding: padding
        ? rSpacing(
            padding.phone ?? 20,
            padding.tablet ?? 40,
            padding.desktop ?? 60,
            deviceInfo.deviceType
          )
        : rSpacing(20, 40, 60, deviceInfo.deviceType),
      alignItems: centered ? 'center' : 'flex-start',
      ...style,
    },
  });

  return <View style={containerStyle.container}>{children}</View>;
};

