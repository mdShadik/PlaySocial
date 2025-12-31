export interface User {
  id: string;
  email: string;
  displayName?: string | null;
  photoURL?: string | null;
  emailVerified: boolean;
}

export interface AuthState {
  user: User | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  error: string | null;
}

export interface GoogleSignInResponse {
  success: boolean;
  user?: User;
  accessToken?: string | null;
  error?: any;
}

export interface AuthContextType extends AuthState {
  signIn: () => Promise<GoogleSignInResponse>;
  signOut: () => Promise<void>;
  clearError: () => void;
}
