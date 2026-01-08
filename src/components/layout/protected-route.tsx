'use client';

import { useAuth } from '@/contexts/auth-context';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Spinner } from '@/components/ui/spinner';
import { apiClient } from '@/lib/api/client';

interface ProtectedRouteProps {
  children: React.ReactNode;
}

export function ProtectedRoute({ children }: ProtectedRouteProps) {
  const { isAuthenticated, isLoading, hasToken } = useAuth();
  const router = useRouter();
  const [mounted, setMounted] = useState(false);

  // Wait for component to mount to check localStorage
  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    // Only redirect after mounting and loading is complete
    if (mounted && !isLoading) {
      // Check if there's a token in localStorage directly
      const tokenExists = apiClient.hasAuthToken();
      
      // Only redirect if there's definitely no token and no authenticated user
      if (!tokenExists && !isAuthenticated) {
        router.replace('/login');
      }
    }
  }, [isAuthenticated, isLoading, router, mounted, hasToken]);

  // Show loading while checking auth state
  if (!mounted || isLoading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-center">
          <Spinner size="lg" />
          <p className="mt-4 text-slate-600 dark:text-slate-400">Loading...</p>
        </div>
      </div>
    );
  }

  // If there's a token, show content even if user data isn't loaded yet
  // This handles the case where the /auth/me endpoint might fail temporarily
  const tokenExists = apiClient.hasAuthToken();
  if (!isAuthenticated && !tokenExists) {
    return null;
  }

  return <>{children}</>;
}
