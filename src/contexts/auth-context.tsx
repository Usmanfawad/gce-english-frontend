'use client';

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { getCurrentUser, login as apiLogin, logout as apiLogout, signup as apiSignup } from '@/lib/api/auth';
import { apiClient } from '@/lib/api/client';
import type { User, LoginRequest, SignupRequest } from '@/types';

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  isAdmin: boolean;
  hasToken: boolean;
  login: (data: LoginRequest) => Promise<void>;
  signup: (data: SignupRequest) => Promise<void>;
  logout: () => Promise<void>;
  refreshUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [hasToken, setHasToken] = useState(false);

  // Check for token on mount
  useEffect(() => {
    setHasToken(apiClient.hasAuthToken());
  }, []);

  const refreshUser = useCallback(async () => {
    const tokenExists = apiClient.hasAuthToken();
    setHasToken(tokenExists);

    if (!tokenExists) {
      setUser(null);
      setIsLoading(false);
      return;
    }

    try {
      const userData = await getCurrentUser();
      setUser(userData);
    } catch (error) {
      // Only clear token if it's an auth error (401)
      // Don't clear for network errors or other issues
      console.error('Failed to fetch user:', error);
      setUser(null);
      // Don't automatically clear token here - let the API client handle 401s
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshUser();

    // Listen for logout events from API client
    const handleLogout = () => {
      setUser(null);
      setHasToken(false);
    };

    window.addEventListener('auth:logout', handleLogout);
    return () => window.removeEventListener('auth:logout', handleLogout);
  }, [refreshUser]);

  const login = async (data: LoginRequest) => {
    await apiLogin(data);
    setHasToken(true);
    await refreshUser();
  };

  const signup = async (data: SignupRequest) => {
    await apiSignup(data);
  };

  const logout = async () => {
    await apiLogout();
    setUser(null);
    setHasToken(false);
  };

  // Check if user is admin (email is admin@admin.com)
  const isAdmin = user?.email === 'admin@admin.com';

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        isAuthenticated: !!user,
        isAdmin,
        hasToken,
        login,
        signup,
        logout,
        refreshUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
