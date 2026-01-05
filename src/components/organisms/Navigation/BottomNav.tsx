'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import {
  Home,
  Dumbbell,
  Pill,
  Brain,
  Menu,
} from 'lucide-react';
import { useState } from 'react';

// Primary nav items for bottom nav (limited for mobile)
const navItems = [
  { href: '/dashboard', label: 'Home', icon: Home },
  { href: '/exercise', label: 'Exercise', icon: Dumbbell, color: 'bg-exercise' },
  { href: '/medications', label: 'Meds', icon: Pill, color: 'bg-medication' },
  { href: '/mental-health', label: 'Mind', icon: Brain, color: 'bg-mental' },
];

export function BottomNav() {
  const pathname = usePathname();
  const [showMenu, setShowMenu] = useState(false);

  return (
    <>
      {/* Bottom Navigation Bar */}
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-card/95 backdrop-blur-lg border-t border-border safe-area-bottom">
        <div className="flex items-center justify-around h-20 px-2">
          {navItems.map((item) => {
            const isActive = pathname === item.href ||
              (item.href !== '/' && pathname.startsWith(item.href));
            const Icon = item.icon;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'flex flex-col items-center justify-center',
                  'min-w-[64px] min-h-[64px] rounded-2xl',
                  'transition-all duration-200',
                  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary',
                  isActive
                    ? 'text-primary'
                    : 'text-muted-foreground active:scale-95'
                )}
              >
                <div
                  className={cn(
                    'flex items-center justify-center',
                    'w-12 h-12 rounded-xl mb-0.5',
                    'transition-all duration-200',
                    isActive
                      ? 'bg-primary/15'
                      : 'bg-transparent'
                  )}
                >
                  <Icon className="h-6 w-6" />
                </div>
                <span className={cn(
                  'text-xs font-medium',
                  isActive ? 'text-primary' : 'text-muted-foreground'
                )}>
                  {item.label}
                </span>
              </Link>
            );
          })}

          {/* More menu button */}
          <button
            onClick={() => setShowMenu(!showMenu)}
            className={cn(
              'flex flex-col items-center justify-center',
              'min-w-[64px] min-h-[64px] rounded-2xl',
              'text-muted-foreground active:scale-95',
              'transition-all duration-200',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary'
            )}
          >
            <div className="flex items-center justify-center w-12 h-12 rounded-xl">
              <Menu className="h-6 w-6" />
            </div>
            <span className="text-xs font-medium">More</span>
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {showMenu && (
        <>
          <div
            className="lg:hidden fixed inset-0 z-40 bg-foreground/40 backdrop-blur-sm animate-fade-in"
            onClick={() => setShowMenu(false)}
          />
          <div className="lg:hidden fixed bottom-24 left-4 right-4 z-50 animate-fade-in-up">
            <div className="bg-card rounded-3xl shadow-2xl p-4 border border-border">
              <div className="grid grid-cols-3 gap-3">
                {[
                  { href: '/nutrition', label: 'Nutrition', icon: '🍎', color: 'bg-nutrition/20' },
                  { href: '/sleep', label: 'Sleep', icon: '🌙', color: 'bg-sleep/20' },
                  { href: '/achievements', label: 'Achievements', icon: '🏆', color: 'bg-achievements/20' },
                  { href: '/profile', label: 'Profile', icon: '👤', color: 'bg-primary/20' },
                  { href: '/settings', label: 'Settings', icon: '⚙️', color: 'bg-muted/20' },
                ].map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setShowMenu(false)}
                    className={cn(
                      'flex flex-col items-center justify-center',
                      'p-4 rounded-2xl',
                      'min-h-[80px]',
                      item.color,
                      'active:scale-95 transition-transform',
                      'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary'
                    )}
                  >
                    <span className="text-2xl mb-1">{item.icon}</span>
                    <span className="text-sm font-medium text-foreground">{item.label}</span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </>
      )}

      {/* Spacer for bottom nav */}
      <div className="lg:hidden h-24" />
    </>
  );
}
