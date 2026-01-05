'use client';

import { forwardRef, InputHTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

export interface SwitchProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'size'> {
  label?: string;
  description?: string;
  size?: 'md' | 'lg';
}

const Switch = forwardRef<HTMLInputElement, SwitchProps>(
  ({ className, label, description, size = 'lg', disabled, id, ...props }, ref) => {
    const inputId = id || `switch-${Math.random().toString(36).substr(2, 9)}`;

    // Large sizes for accessibility
    const sizes = {
      md: {
        track: 'w-14 h-8',
        thumb: 'h-6 w-6',
        translate: 'translate-x-6',
      },
      lg: {
        track: 'w-[72px] h-10',
        thumb: 'h-8 w-8',
        translate: 'translate-x-8',
      },
    };

    const currentSize = sizes[size];

    return (
      <label
        htmlFor={inputId}
        className={cn(
          'group flex items-start gap-4 cursor-pointer',
          'min-h-[60px] py-2',
          disabled && 'cursor-not-allowed opacity-50',
          className
        )}
      >
        {/* Hidden input for form compatibility */}
        <input
          ref={ref}
          id={inputId}
          type="checkbox"
          disabled={disabled}
          className="sr-only peer"
          {...props}
        />

        {/* Visual switch track */}
        <div
          className={cn(
            'relative flex-shrink-0 rounded-full',
            'bg-border transition-colors duration-200',
            'peer-checked:bg-primary',
            'peer-focus-visible:ring-[3px] peer-focus-visible:ring-primary/50 peer-focus-visible:ring-offset-2',
            currentSize.track
          )}
        >
          {/* Thumb */}
          <div
            className={cn(
              'absolute top-1 left-1',
              'rounded-full bg-white shadow-md',
              'transition-transform duration-200',
              'peer-checked:' + currentSize.translate,
              currentSize.thumb
            )}
            style={{
              transform: props.checked ? currentSize.translate.replace('translate-x-', 'translateX(') + ')' : 'translateX(0)',
            }}
          />
        </div>

        {/* Label and description */}
        {(label || description) && (
          <div className="flex-1 pt-1">
            {label && (
              <span className="block text-base font-medium text-foreground">
                {label}
              </span>
            )}
            {description && (
              <span className="block text-sm text-muted-foreground mt-0.5">
                {description}
              </span>
            )}
          </div>
        )}
      </label>
    );
  }
);

Switch.displayName = 'Switch';

export { Switch };
