'use client';

import { forwardRef, InputHTMLAttributes, useState, useId } from 'react';
import { cn } from '@/lib/utils';
import { Eye, EyeOff, AlertCircle } from 'lucide-react';

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  helperText?: string;
  error?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      className,
      type,
      label,
      helperText,
      error,
      leftIcon,
      rightIcon,
      disabled,
      id,
      ...props
    },
    ref
  ) => {
    const [showPassword, setShowPassword] = useState(false);
    const generatedId = useId();
    const inputId = id || generatedId;
    const isPassword = type === 'password';
    const inputType = isPassword && showPassword ? 'text' : type;

    return (
      <div className="w-full space-y-2">
        {label && (
          <label
            htmlFor={inputId}
            className="block text-base font-medium text-foreground"
          >
            {label}
          </label>
        )}

        <div className="relative">
          {leftIcon && (
            <div className="absolute left-5 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none">
              {leftIcon}
            </div>
          )}

          <input
            id={inputId}
            ref={ref}
            type={inputType}
            disabled={disabled}
            aria-invalid={!!error}
            aria-describedby={
              error ? `${inputId}-error` : helperText ? `${inputId}-helper` : undefined
            }
            className={cn(
              // Base styles - large touch target
              'w-full min-h-[60px] px-5 py-4',
              'text-base text-foreground placeholder:text-muted-foreground',
              'bg-card border-2 border-border rounded-[14px]',
              'transition-all duration-200 ease-out',

              // Focus styles
              'focus:outline-none focus:border-primary focus:ring-[3px] focus:ring-primary/20',

              // Hover styles
              'hover:border-primary/50',

              // Disabled styles
              'disabled:opacity-50 disabled:cursor-not-allowed disabled:bg-card-hover',

              // Error styles
              error && 'border-error focus:border-error focus:ring-error/20',

              // Padding adjustments for icons
              leftIcon && 'pl-14',
              (rightIcon || isPassword) && 'pr-14',

              className
            )}
            {...props}
          />

          {isPassword ? (
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className={cn(
                'absolute right-3 top-1/2 -translate-y-1/2',
                'min-w-[48px] min-h-[48px]',
                'flex items-center justify-center',
                'text-muted-foreground hover:text-foreground',
                'transition-colors duration-200',
                'rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50'
              )}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
            >
              {showPassword ? (
                <EyeOff className="h-5 w-5" />
              ) : (
                <Eye className="h-5 w-5" />
              )}
            </button>
          ) : (
            rightIcon && (
              <div className="absolute right-5 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none">
                {rightIcon}
              </div>
            )
          )}
        </div>

        {error && (
          <p
            id={`${inputId}-error`}
            className="flex items-center gap-2 text-sm text-error font-medium"
            role="alert"
          >
            <AlertCircle className="h-4 w-4 flex-shrink-0" />
            {error}
          </p>
        )}

        {helperText && !error && (
          <p
            id={`${inputId}-helper`}
            className="text-sm text-muted-foreground"
          >
            {helperText}
          </p>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';

export { Input };
