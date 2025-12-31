import { SupabaseAuthService } from './supabaseAuth';

class AuthService {
  private _isAuthenticated: boolean = false;

  constructor() {
    // Initialize auth state
    this.checkAuth();
  }

  /**
   * Check if user is authenticated (synchronous check)
   * Note: This uses cached state. For real-time checks, use isAuthenticatedAsync
   */
  isAuthenticated(): boolean {
    return this._isAuthenticated;
  }

  /**
   * Update authentication state
   */
  setAuthenticated(value: boolean) {
    this._isAuthenticated = value;
  }

  /**
   * Check authentication status
   */
  async checkAuth(): Promise<boolean> {
    const result = await SupabaseAuthService.isAuthenticated();
    this._isAuthenticated = result;
    return result;
  }

  /**
   * Async version - recommended for initial checks
   */
  async isAuthenticatedAsync(): Promise<boolean> {
    return SupabaseAuthService.isAuthenticated();
  }
}

export const authService = new AuthService();

