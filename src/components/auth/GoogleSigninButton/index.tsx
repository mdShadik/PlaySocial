import React from 'react';
import { GoogleSigninButton } from '@react-native-google-signin/google-signin';
import { useGoogleSignIn } from '../../../hooks/useGoogleSignin';

interface GoogleSignInButtonProps {
  size?: number;
  color?: number;
  disabled?: boolean;
}

export const GoogleSignInButton: React.FC<GoogleSignInButtonProps> = ({
  size = GoogleSigninButton.Size.Wide,
  color = GoogleSigninButton.Color.Dark,
  disabled = false,
}) => {
  const { signIn, isLoading } = useGoogleSignIn();

  return (
    <GoogleSigninButton
      size={size}
      color={color || 'dark'}
      onPress={signIn}
      disabled={disabled || isLoading}
    />
  );
};
