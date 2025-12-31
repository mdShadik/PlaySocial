import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { AuthState, AuthContextType, GoogleSignInResponse } from '../types/auth';
import { SupabaseAuthService } from '../services/auth/supabaseAuth';
import { authService } from '../services/auth';

// Keep your existing auth reducer
const authReducer = (state: AuthState, action: any): AuthState => {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, isLoading: action.payload };
    case 'SET_USER':
      return {
        ...state,
        user: action.payload,
        isAuthenticated: !!action.payload,
        isLoading: false,
        error: null,
      };
    case 'SET_ERROR':
      return { ...state, error: action.payload, isLoading: false };
    case 'CLEAR_ERROR':
      return { ...state, error: null };
    case 'SIGN_OUT':
      return {
        user: null,
        isAuthenticated: false,
        isLoading: false,
        error: null,
      };
    default:
      return state;
  }
};

const initialState: AuthState = {
  user: null,
  isLoading: true,
  isAuthenticated: false,
  error: null,
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(authReducer, initialState);

  useEffect(() => {
    initializeAuth();
    
    // Listen to auth state changes
    const { data: { subscription } } = SupabaseAuthService.onAuthStateChange((event, session) => {
      console.log('Supabase auth state changed:', event, session);
      
      if (event === 'SIGNED_IN' && session?.user) {
        const user = {
          id: session.user.id,
          email: session.user.email || '',
          displayName: session.user.user_metadata?.full_name || session.user.user_metadata?.name || '',
          photoURL: session.user.user_metadata?.avatar_url || session.user.user_metadata?.picture || '',
          emailVerified: session.user.email_confirmed_at !== null,
        };
        dispatch({ type: 'SET_USER', payload: user });
        authService.setAuthenticated(true);
      } else if (event === 'SIGNED_OUT') {
        dispatch({ type: 'SIGN_OUT' });
        authService.setAuthenticated(false);
      }
    });

    return () => subscription?.unsubscribe();
  }, []);

  const initializeAuth = async () => {
    dispatch({ type: 'SET_LOADING', payload: true });
    
    try {
      await new Promise(resolve => setTimeout(resolve, 100));
      const user = await SupabaseAuthService.getCurrentUserSafe();
      dispatch({ type: 'SET_USER', payload: user });
      authService.setAuthenticated(!!user);
    } catch (error) {
      console.log('Auth initialization info:', error);
      dispatch({ type: 'SET_USER', payload: null });
    } finally {
      dispatch({ type: 'SET_LOADING', payload: false });
    }
  };

  const signIn = async (): Promise<GoogleSignInResponse> => {
    dispatch({ type: 'SET_LOADING', payload: true });
    dispatch({ type: 'CLEAR_ERROR' });

    try {
      const result = await SupabaseAuthService.signInWithGoogle();
      
      if (result.success && result.user) {
        dispatch({ type: 'SET_USER', payload: result.user });
        authService.setAuthenticated(true);
        return {
          success: true,
          user: result.user,
        };
      } else {
        dispatch({ type: 'SET_ERROR', payload: result.error || 'Authentication failed' });
        return {
          success: false,
          error: result.error,
        };
      }
    } catch (error: any) {
      const errorMessage = error.message || 'Authentication failed';
      dispatch({ type: 'SET_ERROR', payload: errorMessage });
      return {
        success: false,
        error: errorMessage,
      };
    }
  };

  const signOut = async (): Promise<void> => {
    try {
      await SupabaseAuthService.signOut();
      dispatch({ type: 'SIGN_OUT' });
      authService.setAuthenticated(false);
    } catch (error) {
      console.error('Sign-out error:', error);
      dispatch({ type: 'SET_ERROR', payload: 'Sign-out failed' });
    }
  };

  const clearError = () => {
    dispatch({ type: 'CLEAR_ERROR' });
  };

  const value: AuthContextType = {
    ...state,
    signIn,
    signOut,
    clearError,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
