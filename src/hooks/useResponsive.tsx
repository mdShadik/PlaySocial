import { useState, useEffect } from 'react';
import { Dimensions, ScaledSize } from 'react-native';
import { DeviceInfo, DeviceType, Orientation } from '../types/responsive';
import { getDeviceType } from '../config/responsive/breakpoints';

const getOrientation = (width: number, height: number): Orientation => {
  return width > height ? 'landscape' : 'portrait';
};

const getDeviceInfo = (window: ScaledSize): DeviceInfo => {
  const width = window.width;
  const height = window.height;
  const deviceType = getDeviceType(width);
  const orientation = getOrientation(width, height);

  return {
    width,
    height,
    scale: window.scale,
    fontScale: window.fontScale,
    deviceType,
    orientation,
    isTablet: deviceType === 'tablet' || deviceType === 'desktop',
    isPhone: deviceType === 'phone',
    isLandscape: orientation === 'landscape',
    isPortrait: orientation === 'portrait',
  };
};

export const useResponsive = (): DeviceInfo => {
  const [deviceInfo, setDeviceInfo] = useState<DeviceInfo>(() => {
    const window = Dimensions.get('window');
    return getDeviceInfo(window);
  });

  useEffect(() => {
    const subscription = Dimensions.addEventListener('change', ({ window }) => {
      setDeviceInfo(getDeviceInfo(window));
    });

    return () => {
      subscription?.remove();
    };
  }, []);

  return deviceInfo;
};

