import React from 'react';
import { GoogleSigninButton } from '@react-native-google-signin/google-signin';
import { useGoogleSignIn } from '../../../hooks/useGoogleSignin';
import { useTheme } from '../../../context/ThemeContext';

interface GoogleSignInButtonProps {
  size?: number;
  color?: number;
  disabled?: boolean;
}

export const GoogleSignInButton: React.FC<GoogleSignInButtonProps> = ({
  size = GoogleSigninButton.Size.Wide,
  color,
  disabled = false,
}) => {
  const { signIn, isLoading } = useGoogleSignIn();
  const { isDark } = useTheme();

  // Use theme-aware color if not explicitly provided
  const buttonColor = color !== undefined 
    ? color 
    : (isDark ? GoogleSigninButton.Color.Light : GoogleSigninButton.Color.Dark);

  return (
    <GoogleSigninButton
      size={size}
      color={buttonColor as any}
      onPress={signIn}
      disabled={disabled || isLoading}
    />
  );
};
