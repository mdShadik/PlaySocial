import { DeviceType } from '../types/responsive';
import { getResponsiveValue, spacing, fontSizes } from '../config/responsive/breakpoints';

/**
 * Get responsive spacing value
 */
export const rSpacing = (
  phone?: number,
  tablet?: number,
  desktop?: number,
  deviceType: DeviceType = 'phone'
): number => {
  return getResponsiveValue(
    {
      phone: phone ?? spacing.md,
      tablet: tablet ?? phone ?? spacing.lg,
      desktop: desktop ?? tablet ?? phone ?? spacing.xl,
      default: spacing.md,
    },
    deviceType
  );
};

/**
 * Get responsive font size
 */
export const rFontSize = (
  phone?: number,
  tablet?: number,
  desktop?: number,
  deviceType: DeviceType = 'phone'
): number => {
  return getResponsiveValue(
    {
      phone: phone ?? fontSizes.md,
      tablet: tablet ?? phone ?? fontSizes.lg,
      desktop: desktop ?? tablet ?? phone ?? fontSizes.xl,
      default: fontSizes.md,
    },
    deviceType
  );
};

/**
 * Get responsive width percentage
 */
export const rWidth = (
  phone: number,
  tablet?: number,
  desktop?: number,
  deviceType: DeviceType = 'phone',
  screenWidth?: number
): number => {
  if (!screenWidth) return 0;
  
  const percentage = getResponsiveValue(
    {
      phone,
      tablet: tablet ?? phone,
      desktop: desktop ?? tablet ?? phone,
      default: phone,
    },
    deviceType
  );
  
  return (screenWidth * percentage) / 100;
};

/**
 * Get responsive width from percentage (requires screenWidth from deviceInfo)
 */
export const rWidthPercent = (
  phonePercent: number,
  tabletPercent?: number,
  desktopPercent?: number,
  deviceType: DeviceType = 'phone',
  screenWidth: number
): number => {
  const percentage = getResponsiveValue(
    {
      phone: phonePercent,
      tablet: tabletPercent ?? phonePercent,
      desktop: desktopPercent ?? tabletPercent ?? phonePercent,
      default: phonePercent,
    },
    deviceType
  );
  
  return (screenWidth * percentage) / 100;
};

/**
 * Get responsive value based on device type
 */
export const rValue = <T>(
  phone: T,
  tablet?: T,
  desktop?: T,
  deviceType: DeviceType = 'phone'
): T => {
  return getResponsiveValue(
    {
      phone,
      tablet: tablet ?? phone,
      desktop: desktop ?? tablet ?? phone,
      default: phone,
    },
    deviceType
  );
};

/**
 * Get responsive padding object
 */
export const rPadding = (
  phone: number,
  tablet?: number,
  desktop?: number,
  deviceType: DeviceType = 'phone'
) => {
  const value = rSpacing(phone, tablet, desktop, deviceType);
  return {
    padding: value,
    paddingHorizontal: value,
    paddingVertical: value,
  };
};

/**
 * Get responsive margin object
 */
export const rMargin = (
  phone: number,
  tablet?: number,
  desktop?: number,
  deviceType: DeviceType = 'phone'
) => {
  const value = rSpacing(phone, tablet, desktop, deviceType);
  return {
    margin: value,
    marginHorizontal: value,
    marginVertical: value,
  };
};

