'use client';

import { forwardRef, ButtonHTMLAttributes } from 'react';
import { cn } from '@/lib/utils';
import { Loader2 } from 'lucide-react';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  fullWidth?: boolean;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = 'primary',
      size = 'lg',
      isLoading = false,
      leftIcon,
      rightIcon,
      fullWidth = false,
      disabled,
      children,
      ...props
    },
    ref
  ) => {
    const baseStyles = `
      inline-flex items-center justify-center gap-3
      font-semibold text-base
      rounded-[14px]
      transition-all duration-200 ease-out
      focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-offset-2
      disabled:opacity-50 disabled:cursor-not-allowed disabled:pointer-events-none
      active:scale-[0.98]
      select-none
    `;

    const variants = {
      primary: `
        bg-primary text-primary-foreground
        hover:bg-primary-dark hover:shadow-lg hover:shadow-primary/20
        focus-visible:ring-primary/50
      `,
      secondary: `
        bg-secondary text-secondary-foreground
        hover:bg-secondary-dark hover:shadow-lg hover:shadow-secondary/20
        focus-visible:ring-secondary/50
      `,
      outline: `
        bg-transparent text-foreground
        border-2 border-border
        hover:bg-card-hover hover:border-primary
        focus-visible:ring-primary/50
      `,
      ghost: `
        bg-transparent text-foreground
        hover:bg-card-hover
        focus-visible:ring-primary/50
      `,
      danger: `
        bg-error text-white
        hover:bg-error-dark hover:shadow-lg hover:shadow-error/20
        focus-visible:ring-error/50
      `,
    };

    // Extra-large touch targets for accessibility
    const sizes = {
      sm: 'min-h-[48px] px-5 text-sm',
      md: 'min-h-[52px] px-6 text-base',
      lg: 'min-h-[60px] px-8 text-base',
      xl: 'min-h-[68px] px-10 text-lg',
    };

    return (
      <button
        ref={ref}
        className={cn(
          baseStyles,
          variants[variant],
          sizes[size],
          fullWidth && 'w-full',
          className
        )}
        disabled={disabled || isLoading}
        {...props}
      >
        {isLoading ? (
          <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
        ) : (
          leftIcon
        )}
        {children}
        {!isLoading && rightIcon}
      </button>
    );
  }
);

Button.displayName = 'Button';

export { Button };
