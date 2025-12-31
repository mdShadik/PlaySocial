export type DeviceType = 'phone' | 'tablet' | 'desktop';
export type Orientation = 'portrait' | 'landscape';

export interface DeviceInfo {
  width: number;
  height: number;
  scale: number;
  fontScale: number;
  deviceType: DeviceType;
  orientation: Orientation;
  isTablet: boolean;
  isPhone: boolean;
  isLandscape: boolean;
  isPortrait: boolean;
}

export interface ResponsiveValue<T> {
  phone?: T;
  tablet?: T;
  desktop?: T;
  default: T;
}

export interface Breakpoints {
  phone: number;
  tablet: number;
  desktop: number;
}

