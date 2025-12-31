import {
  GoogleSignin,
  statusCodes,
} from '@react-native-google-signin/google-signin';
import { GoogleSignInResponse } from '../../../types/auth';

export class GoogleAuthService {
  static async signIn(): Promise<GoogleSignInResponse> {
    try {
      await GoogleSignin.hasPlayServices();
      
      const response = await GoogleSignin.signIn();
      console.log("Full Google response structure:", JSON.stringify(response, null, 2));
      
      if (response?.data) {
        return {
          success: true,
          user: {
            id: response.data.user.id,
            email: response.data.user.email,
            displayName: response.data.user.name || undefined,
            photoURL: response.data.user.photo || undefined,
            emailVerified: true,
          },
          accessToken: response.data.idToken,
        };
      } else {
        return {
          success: false,
          error: 'Sign in was cancelled by user',
        };
      }
      
    } catch (error: any) {
      console.log("Google sign-in error:", error);
      
      let errorMessage = 'An unknown error occurred';
      
      if (error?.code) {
        switch (error.code) {
          case statusCodes.IN_PROGRESS:
            errorMessage = 'Sign in already in progress';
            break;
          case statusCodes.PLAY_SERVICES_NOT_AVAILABLE:
            errorMessage = 'Play services not available or outdated';
            break;
          default:
            errorMessage = error.message || 'Google sign-in failed';
        }
      }
      
      return {
        success: false,
        error: errorMessage,
      };
    }
  }

  static async signOut(): Promise<void> {
    try {
      await GoogleSignin.signOut();
    } catch (error) {
      console.error('Google sign-out error:', error);
      throw error;
    }
  }

  static async isSignedIn(): Promise<boolean> {
    return GoogleSignin.isSignedIn();
  }
}
