import { ReactNode } from 'react';

interface AuthLayoutProps {
  children: ReactNode;
}

export default function AuthLayout({ children }: AuthLayoutProps) {
  return (
    <div className="min-h-screen bg-background bg-organic">
      {/* Skip link for accessibility */}
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <div className="flex min-h-screen">
        {/* Left side - Branding (hidden on mobile) */}
        <div className="hidden lg:flex lg:w-1/2 xl:w-2/5 relative overflow-hidden">
          {/* Background gradient */}
          <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary-dark to-accent opacity-90" />

          {/* Decorative shapes */}
          <div className="absolute top-20 left-20 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
          <div className="absolute bottom-40 right-10 w-80 h-80 bg-accent/20 rounded-full blur-3xl" />
          <div className="absolute top-1/2 left-1/4 w-48 h-48 bg-secondary/20 rounded-full blur-2xl" />

          {/* Content */}
          <div className="relative z-10 flex flex-col justify-center p-12 xl:p-16 text-white">
            <div className="mb-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    className="w-8 h-8"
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
                <span className="text-3xl font-bold">Parky</span>
              </div>
              <h1 className="text-4xl xl:text-5xl font-bold leading-tight mb-4">
                Your companion for living well with Parkinson&apos;s
              </h1>
              <p className="text-lg xl:text-xl text-white/80 leading-relaxed">
                Track medications, exercise, sleep, nutrition, and mental wellness
                all in one place. Built with accessibility at its heart.
              </p>
            </div>

            {/* Features list */}
            <div className="space-y-4 mt-8">
              {[
                'Exercise tracking with 150 min/week goal',
                'Medication & on/off state logging',
                'Sleep diary with hygiene checklist',
                'Mood tracking & journaling',
              ].map((feature, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                  <span className="text-white/90">{feature}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right side - Form */}
        <main
          id="main-content"
          className="flex-1 flex items-center justify-center p-6 lg:p-12"
        >
          <div className="w-full max-w-md">
            {/* Mobile logo */}
            <div className="lg:hidden mb-8 text-center">
              <div className="inline-flex items-center gap-3 mb-4">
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
                <span className="text-2xl font-bold text-foreground">Parky</span>
              </div>
              <p className="text-muted-foreground">
                Your wellness companion
              </p>
            </div>

            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
