'use client';

import { ReactNode, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Sidebar } from '@/components/organisms/Navigation/Sidebar';
import { BottomNav } from '@/components/organisms/Navigation/BottomNav';
import { useAuth } from '@/components/providers/AuthProvider';

interface DashboardLayoutProps {
  children: ReactNode;
}

export default function DashboardLayout({ children }: DashboardLayoutProps) {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) {
      router.push('/login');
    }
  }, [user, loading, router]);

  // Show loading state
  if (loading) {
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
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  // Don't render dashboard if not authenticated
  if (!user) {
    return null;
  }

  return (
    <div className="min-h-screen bg-background bg-organic">
      {/* Skip link */}
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <div className="flex">
        {/* Desktop Sidebar */}
        <Sidebar />

        {/* Main Content Area */}
        <main
          id="main-content"
          className="flex-1 min-h-screen lg:max-h-screen lg:overflow-y-auto"
        >
          {/* Mobile Header */}
          <header className="lg:hidden sticky top-0 z-30 bg-card/95 backdrop-blur-lg border-b border-border">
            <div className="flex items-center justify-between h-16 px-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    className="w-6 h-6 text-white"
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
                <span className="text-lg font-bold text-foreground">Parky</span>
              </div>
            </div>
          </header>

          {/* Page Content */}
          <div className="p-4 lg:p-8">
            {children}
          </div>

          {/* Mobile Bottom Nav */}
          <BottomNav />
        </main>
      </div>
    </div>
  );
}
