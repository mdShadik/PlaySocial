import { Breakpoints, DeviceType } from '../../types/responsive';

// Breakpoints in pixels
export const breakpoints: Breakpoints = {
  phone: 600,      // Below 600px width = phone
  tablet: 1024,    // 600px - 1024px = tablet
  desktop: 1025,   // Above 1024px = desktop/tablet landscape
};

// Get device type based on width
export const getDeviceType = (width: number): DeviceType => {
  if (width < breakpoints.phone) {
    return 'phone';
  } else if (width < breakpoints.tablet) {
    return 'tablet';
  } else {
    return 'desktop';
  }
};

// Responsive spacing scale
export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

// Responsive font sizes
export const fontSizes = {
  xs: 10,
  sm: 12,
  md: 14,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
};

// Get responsive value based on device type
export const getResponsiveValue = <T>(
  values: { phone?: T; tablet?: T; desktop?: T; default: T },
  deviceType: DeviceType
): T => {
  switch (deviceType) {
    case 'phone':
      return values.phone ?? values.default;
    case 'tablet':
      return values.tablet ?? values.default;
    case 'desktop':
      return values.desktop ?? values.default;
    default:
      return values.default;
  }
};

