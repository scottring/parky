'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import {
  Home,
  Dumbbell,
  Apple,
  Moon,
  Pill,
  Brain,
  Trophy,
  Settings,
  LogOut,
  User,
} from 'lucide-react';
import { signOut } from '@/lib/firebase/auth';
import { useAuth } from '@/components/providers/AuthProvider';

const navItems = [
  { href: '/dashboard', label: 'Dashboard', icon: Home },
  { href: '/exercise', label: 'Exercise', icon: Dumbbell, color: 'text-exercise' },
  { href: '/nutrition', label: 'Nutrition', icon: Apple, color: 'text-nutrition' },
  { href: '/sleep', label: 'Sleep', icon: Moon, color: 'text-sleep' },
  { href: '/medications', label: 'Medications', icon: Pill, color: 'text-medication' },
  { href: '/mental-health', label: 'Mental Health', icon: Brain, color: 'text-mental' },
  { href: '/achievements', label: 'Achievements', icon: Trophy, color: 'text-achievements' },
];

const bottomItems = [
  { href: '/profile', label: 'Profile', icon: User },
  { href: '/settings', label: 'Settings', icon: Settings },
];

export function Sidebar() {
  const pathname = usePathname();
  const { userProfile } = useAuth();

  const handleSignOut = async () => {
    try {
      await signOut();
    } catch (error) {
      console.error('Error signing out:', error);
    }
  };

  return (
    <aside className="hidden lg:flex lg:flex-col lg:w-72 xl:w-80 h-screen bg-card border-r border-border">
      {/* Logo */}
      <div className="p-6 border-b border-border">
        <Link href="/" className="flex items-center gap-3">
          <div className="w-12 h-12 bg-primary rounded-2xl flex items-center justify-center">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              className="w-7 h-7 text-white"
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
          <div>
            <span className="text-xl font-bold text-foreground">Parky</span>
            <p className="text-xs text-muted-foreground">Wellness Companion</p>
          </div>
        </Link>
      </div>

      {/* Main Navigation */}
      <nav className="flex-1 overflow-y-auto p-4">
        <ul className="space-y-2">
          {navItems.map((item) => {
            const isActive = pathname === item.href ||
              (item.href !== '/' && pathname.startsWith(item.href));
            const Icon = item.icon;

            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={cn(
                    'flex items-center gap-4 px-4 py-4 rounded-xl',
                    'min-h-[60px]',
                    'text-base font-medium',
                    'transition-all duration-200',
                    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary',
                    isActive
                      ? 'bg-primary/10 text-primary'
                      : 'text-muted-foreground hover:bg-card-hover hover:text-foreground'
                  )}
                >
                  <Icon
                    className={cn(
                      'h-6 w-6 flex-shrink-0',
                      isActive && item.color
                    )}
                  />
                  <span>{item.label}</span>
                  {isActive && (
                    <div className="ml-auto w-1.5 h-6 bg-primary rounded-full" />
                  )}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Bottom Section */}
      <div className="p-4 border-t border-border space-y-2">
        {bottomItems.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'flex items-center gap-4 px-4 py-3 rounded-xl',
                'min-h-[52px]',
                'text-base font-medium',
                'transition-all duration-200',
                'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary',
                isActive
                  ? 'bg-primary/10 text-primary'
                  : 'text-muted-foreground hover:bg-card-hover hover:text-foreground'
              )}
            >
              <Icon className="h-5 w-5 flex-shrink-0" />
              <span>{item.label}</span>
            </Link>
          );
        })}

        <button
          onClick={handleSignOut}
          className={cn(
            'w-full flex items-center gap-4 px-4 py-3 rounded-xl',
            'min-h-[52px]',
            'text-base font-medium',
            'text-muted-foreground hover:bg-error/10 hover:text-error',
            'transition-all duration-200',
            'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-error'
          )}
        >
          <LogOut className="h-5 w-5 flex-shrink-0" />
          <span>Sign out</span>
        </button>
      </div>

      {/* User info */}
      {userProfile && (
        <div className="p-4 border-t border-border">
          <div className="flex items-center gap-3 px-2">
            <div className="w-10 h-10 bg-primary/20 rounded-full flex items-center justify-center">
              <span className="text-primary font-semibold">
                {userProfile.displayName?.charAt(0).toUpperCase()}
              </span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-foreground truncate">
                {userProfile.displayName}
              </p>
              <p className="text-xs text-muted-foreground truncate">
                Level {userProfile.level} • {userProfile.totalPoints} pts
              </p>
            </div>
          </div>
        </div>
      )}
    </aside>
  );
}
