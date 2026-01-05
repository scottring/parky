'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/components/providers/AuthProvider';

// This is the entry point - redirects to dashboard or login
export default function HomePage() {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading) {
      if (user) {
        // Redirect to dashboard for logged in users
        router.replace('/dashboard');
      } else {
        // Redirect to login for non-authenticated users
        router.replace('/login');
      }
    }
  }, [user, loading, router]);

  // Show loading while checking auth
  return (
    <div className="min-h-screen bg-background flex items-center justify-center">
      <div className="text-center">
        <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center mx-auto mb-4 animate-pulse-gentle">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            className="w-9 h-9 text-white"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M12 2a10 10 0 1 0 10 10" />
            <path d="M12 12 12 6" />
            <path d="M12 12 16 14" />
            <circle cx="12" cy="12" r="3" />
          </svg>
        </div>
        <p className="text-muted-foreground">Loading Parky...</p>
      </div>
    </div>
  );
}
