// lib/auth-token.ts - Token-based authentication utilities

interface User {
  _id: string;
  name: string;
  email: string;
  phone: string;
  role: string;
  isActive: boolean;
}

// Token-based authentication utilities
export const authToken = {
  // Check if user is authenticated (has valid token)
  isAuthenticated(): boolean {
    if (typeof window === 'undefined') return false;
    const token = localStorage.getItem('token');
    const userStr = localStorage.getItem('user');
    return !!(token && userStr);
  },

  // Get user data from localStorage
  getUser(): User | null {
    if (typeof window === 'undefined') return null;
    try {
      const userStr = localStorage.getItem('user');
      return userStr ? JSON.parse(userStr) : null;
    } catch (error) {
      console.error('Error parsing user data:', error);
      return null;
    }
  },

  // Get authentication token
  getToken(): string | null {
    if (typeof window === 'undefined') return null;
    return localStorage.getItem('token');
  },

  // Set authentication data
  setAuthData(token: string, user: User): void {
    if (typeof window === 'undefined') return;
    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(user));
    // Also set cookie for server-side access
    const expires = new Date();
    expires.setTime(expires.getTime() + 7 * 24 * 60 * 60 * 1000); // 7 days
    document.cookie = `token=${token};expires=${expires.toUTCString()};path=/;SameSite=Lax`;
  },

  // Clear authentication data
  clearAuthData(): void {
    if (typeof window === 'undefined') return;
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    document.cookie = 'token=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
  },

  // Check if user is admin
  isAdmin(): boolean {
    const user = this.getUser();
    return user?.role === 'admin';
  },

  // Get user data with fallback
  getUserData(defaultPhone = ''): {
    name: string;
    email: string;
    phone: string;
    id: string;
    role: string;
  } {
    const user = this.getUser();
    if (user) {
      return {
        name: user.name || '',
        email: user.email || '',
        phone: user.phone || defaultPhone,
        id: user._id,
        role: user.role || 'user'
      };
    }
    return {
      name: '',
      email: '',
      phone: defaultPhone,
      id: `user_${Date.now()}`,
      role: 'user'
    };
  }
};