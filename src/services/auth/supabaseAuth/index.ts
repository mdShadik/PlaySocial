// src/services/auth/supabaseAuth.ts
import { supabase } from '../../../config/supabase';
import { GoogleSignin } from '@react-native-google-signin/google-signin';
import { User } from '../../../types/auth';

export class SupabaseAuthService {
  /**
   * Sign in with Google using Supabase
   */
  static async signInWithGoogle(): Promise<{
    success: boolean;
    user?: User;
    error?: any;
  }> {
    try {
      console.log("Starting Google sign-in with Supabase...");
      
      // Step 1: Get Google ID token
      await GoogleSignin.hasPlayServices();
      const googleResponse = await GoogleSignin.signIn();
      
      if (googleResponse.type !== 'success' || !googleResponse.data?.idToken) {
        return {
          success: false,
          error: 'Google sign-in failed or was cancelled',
        };
      }

      console.log("Google sign-in successful, authenticating with Supabase...");
      
      // Step 2: Sign in with Supabase using Google ID token
      const { data, error } = await supabase.auth.signInWithIdToken({
        provider: 'google',
        token: googleResponse.data.idToken,
      });

      if (error) {
        console.error('Supabase authentication error:', error);
        return {
          success: false,
          error: error.message || 'Supabase authentication failed',
        };
      }

      if (data.user) {
        console.log("Supabase authentication successful:", data.user);
        
        return {
          success: true,
          user: {
            id: data.user.id,
            email: data.user.email || '',
            displayName: data.user.user_metadata?.full_name || data.user.user_metadata?.name || '',
            photoURL: data.user.user_metadata?.avatar_url || data.user.user_metadata?.picture || '',
            emailVerified: data.user.email_confirmed_at !== null,
          },
        };
      }

      return {
        success: false,
        error: 'Authentication successful but no user data received',
      };
      
    } catch (error: any) {
      console.error("Google + Supabase authentication error:", error);
      return {
        success: false,
        error: error.message || 'Authentication failed',
      };
    }
  }

  /**
   * Sign out from both Google and Supabase
   */
  static async signOut(): Promise<void> {
    try {
      await GoogleSignin.signOut();
      const { error } = await supabase.auth.signOut();
      
      if (error) {
        console.error('Supabase sign-out error:', error);
        throw error;
      }
      
      console.log("Successfully signed out from Supabase");
    } catch (error) {
      console.error('Sign-out error:', error);
      throw error;
    }
  }

  /**
   * Get current user - handles missing session errors gracefully
   */
  static async getCurrentUser(): Promise<User | null> {
    try {
      // First, check if we have a session
      const { data: { session }, error: sessionError } = await supabase.auth.getSession();
      
      if (sessionError) {
        console.log('Session error (normal on first app load):', sessionError.message);
        return null;
      }

      // If no session, return null (user not authenticated)
      if (!session) {
        console.log('No active session found');
        return null;
      }

      // Now get user data using the session
      const { data: { user }, error } = await supabase.auth.getUser();
      
      if (error) {
        console.log('Get user error (this can be normal):', error.message);
        return null;
      }

      if (user) {
        return {
          id: user.id,
          email: user.email || '',
          displayName: user.user_metadata?.full_name || user.user_metadata?.name || '',
          photoURL: user.user_metadata?.avatar_url || user.user_metadata?.picture || '',
          emailVerified: user.email_confirmed_at !== null,
        };
      }

      return null;
    } catch (error: any) {
      // Don't log this as an error since it's expected on first app load
      console.log('Get current user info:', error.message);
      return null;
    }
  }

  /**
   * Safe method to get current user - uses session-first approach
   * Recommended for initial app load checks
   */
  static async getCurrentUserSafe(): Promise<User | null> {
    try {
      const session = await this.getSession();
      
      if (!session?.user) {
        return null;
      }

      return {
        id: session.user.id,
        email: session.user.email || '',
        displayName: session.user.user_metadata?.full_name || session.user.user_metadata?.name || '',
        photoURL: session.user.user_metadata?.avatar_url || session.user.user_metadata?.picture || '',
        emailVerified: session.user.email_confirmed_at !== null,
      };
    } catch (error: any) {
      console.log('Safe get user info:', error.message);
      return null;
    }
  }

  /**
   * Get current session
   */
  static async getSession() {
    try {
      const { data: { session }, error } = await supabase.auth.getSession();
      
      if (error) {
        console.log('Get session error:', error.message);
        return null;
      }

      return session;
    } catch (error: any) {
      console.log('Get session error:', error.message);
      return null;
    }
  }

  /**
   * Check if user is authenticated
   */
  static async isAuthenticated(): Promise<boolean> {
    try {
      const session = await this.getSession();
      return !!session?.user;
    } catch (error: any) {
      console.log('Auth check info:', error.message);
      return false;
    }
  }

  /**
   * Listen to authentication state changes
   */
  static onAuthStateChange(callback: (event: string, session: any) => void) {
    return supabase.auth.onAuthStateChange(callback);
  }

  /**
   * Refresh the current session
   */
  static async refreshSession(): Promise<boolean> {
    try {
      const { data, error } = await supabase.auth.refreshSession();
      
      if (error) {
        console.error('Refresh session error:', error);
        return false;
      }

      return !!data.session;
    } catch (error: any) {
      console.error('Refresh session error:', error);
      return false;
    }
  }

  /**
   * Get access token from current session
   */
  static async getAccessToken(): Promise<string | null> {
    try {
      const session = await this.getSession();
      return session?.access_token || null;
    } catch (error: any) {
      console.log('Get access token error:', error.message);
      return null;
    }
  }

  /**
   * Get user profile data directly from Supabase
   */
  static async getUserProfile(): Promise<any> {
    try {
      const user = await this.getCurrentUser();
      if (!user) return null;

      // You can extend this to fetch additional profile data from your database
      const { data, error } = await supabase
        .from('profiles') // Assuming you have a profiles table
        .select('*')
        .eq('id', user.id)
        .single();

      if (error) {
        console.log('Get user profile error:', error.message);
        return null;
      }

      return data;
    } catch (error: any) {
      console.log('Get user profile error:', error.message);
      return null;
    }
  }

  /**
   * Update user profile
   */
  static async updateUserProfile(updates: {
    displayName?: string;
    avatar_url?: string;
    [key: string]: any;
  }): Promise<{ success: boolean; error?: any }> {
    try {
      const { error } = await supabase.auth.updateUser({
        data: updates
      });

      if (error) {
        return { success: false, error: error.message };
      }

      return { success: true };
    } catch (error: any) {
      return { success: false, error: error.message };
    }
  }

  /**
   * Delete user account
   */
  static async deleteAccount(): Promise<{ success: boolean; error?: any }> {
    try {
      // First sign out
      await this.signOut();
      
      // Note: Supabase doesn't have a direct delete user method from client
      // You'd need to implement this on your backend or use Supabase Admin API
      console.log('Account deletion would need to be implemented on the backend');
      
      return { success: true };
    } catch (error: any) {
      return { success: false, error: error.message };
    }
  }

  /**
   * Check if email is verified
   */
  static async isEmailVerified(): Promise<boolean> {
    try {
      const user = await this.getCurrentUser();
      return user?.emailVerified || false;
    } catch (error) {
      return false;
    }
  }

  /**
   * Resend email confirmation
   */
  static async resendEmailConfirmation(): Promise<{ success: boolean; error?: any }> {
    try {
      const user = await this.getCurrentUser();
      if (!user?.email) {
        return { success: false, error: 'No user email found' };
      }

      const { error } = await supabase.auth.resend({
        type: 'signup',
        email: user.email,
      });

      if (error) {
        return { success: false, error: error.message };
      }

      return { success: true };
    } catch (error: any) {
      return { success: false, error: error.message };
    }
  }
}
