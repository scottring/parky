'use client';

import {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from 'react';

type Theme = 'light' | 'dark' | 'system';
type FontSize = 'normal' | 'large' | 'xl';

interface ThemeContextType {
  theme: Theme;
  resolvedTheme: 'light' | 'dark';
  fontSize: FontSize;
  highContrast: boolean;
  reduceMotion: boolean;
  setTheme: (theme: Theme) => void;
  setFontSize: (size: FontSize) => void;
  setHighContrast: (enabled: boolean) => void;
  setReduceMotion: (enabled: boolean) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

interface ThemeProviderProps {
  children: ReactNode;
  defaultTheme?: Theme;
}

export function ThemeProvider({
  children,
  defaultTheme = 'system',
}: ThemeProviderProps) {
  const [theme, setThemeState] = useState<Theme>(defaultTheme);
  const [resolvedTheme, setResolvedTheme] = useState<'light' | 'dark'>('light');
  const [fontSize, setFontSizeState] = useState<FontSize>('normal');
  const [highContrast, setHighContrastState] = useState(false);
  const [reduceMotion, setReduceMotionState] = useState(false);
  const [mounted, setMounted] = useState(false);

  // Load saved preferences on mount
  useEffect(() => {
    setMounted(true);

    const savedTheme = localStorage.getItem('parky-theme') as Theme | null;
    const savedFontSize = localStorage.getItem('parky-font-size') as FontSize | null;
    const savedHighContrast = localStorage.getItem('parky-high-contrast') === 'true';
    const savedReduceMotion = localStorage.getItem('parky-reduce-motion') === 'true';

    if (savedTheme) setThemeState(savedTheme);
    if (savedFontSize) setFontSizeState(savedFontSize);
    setHighContrastState(savedHighContrast);
    setReduceMotionState(savedReduceMotion);

    // Check system preference for reduced motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion && !savedReduceMotion) {
      setReduceMotionState(true);
    }
  }, []);

  // Resolve system theme
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');

    const updateResolvedTheme = () => {
      if (theme === 'system') {
        setResolvedTheme(mediaQuery.matches ? 'dark' : 'light');
      } else {
        setResolvedTheme(theme);
      }
    };

    updateResolvedTheme();
    mediaQuery.addEventListener('change', updateResolvedTheme);

    return () => mediaQuery.removeEventListener('change', updateResolvedTheme);
  }, [theme]);

  // Apply theme to document
  useEffect(() => {
    if (!mounted) return;

    const root = document.documentElement;

    // Theme
    root.setAttribute('data-theme', resolvedTheme);

    // Font size
    root.setAttribute('data-font-size', fontSize);

    // High contrast
    root.setAttribute('data-high-contrast', highContrast.toString());

    // Reduce motion (CSS handles this via media query, but we add an attribute too)
    root.setAttribute('data-reduce-motion', reduceMotion.toString());
  }, [mounted, resolvedTheme, fontSize, highContrast, reduceMotion]);

  const setTheme = (newTheme: Theme) => {
    setThemeState(newTheme);
    localStorage.setItem('parky-theme', newTheme);
  };

  const setFontSize = (size: FontSize) => {
    setFontSizeState(size);
    localStorage.setItem('parky-font-size', size);
  };

  const setHighContrast = (enabled: boolean) => {
    setHighContrastState(enabled);
    localStorage.setItem('parky-high-contrast', enabled.toString());
  };

  const setReduceMotion = (enabled: boolean) => {
    setReduceMotionState(enabled);
    localStorage.setItem('parky-reduce-motion', enabled.toString());
  };

  // Prevent flash of wrong theme
  if (!mounted) {
    return (
      <div style={{ visibility: 'hidden' }}>
        {children}
      </div>
    );
  }

  return (
    <ThemeContext.Provider
      value={{
        theme,
        resolvedTheme,
        fontSize,
        highContrast,
        reduceMotion,
        setTheme,
        setFontSize,
        setHighContrast,
        setReduceMotion,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}
