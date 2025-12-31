import { GoogleSignin } from '@react-native-google-signin/google-signin';
import { ENV } from '../env';

export const GOOGLE_CONFIG = {
  webClientId: ENV.WEB_CLIENT_ID_GOOGLE,
  scopes: ['https://www.googleapis.com/auth/drive.readonly'],
  offlineAccess: true,
  forceCodeForRefreshToken: false,
};

console.log('Web Client ID:', GOOGLE_CONFIG.webClientId);

export const configureGoogleSignIn = () => {
  GoogleSignin.configure(GOOGLE_CONFIG);
};
