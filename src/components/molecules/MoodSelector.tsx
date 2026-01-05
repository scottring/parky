'use client';

import { cn } from '@/lib/utils';
import type { MoodLevel } from '@/types';
import { MOOD_LEVELS } from '@/types/mentalHealth.types';

interface MoodSelectorProps {
  value: MoodLevel | null;
  onChange: (mood: MoodLevel) => void;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const moodOrder: MoodLevel[] = ['very_low', 'low', 'okay', 'good', 'great'];

export function MoodSelector({ value, onChange, size = 'md', className }: MoodSelectorProps) {
  const sizeClasses = {
    sm: 'w-12 h-12 text-2xl',
    md: 'w-16 h-16 text-3xl',
    lg: 'w-20 h-20 text-4xl',
  };

  return (
    <div className={cn('flex justify-center gap-3', className)}>
      {moodOrder.map((mood) => {
        const { label, emoji } = MOOD_LEVELS[mood];
        const isSelected = value === mood;

        return (
          <button
            key={mood}
            type="button"
            onClick={() => onChange(mood)}
            className={cn(
              'rounded-2xl flex flex-col items-center justify-center transition-all',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2',
              sizeClasses[size],
              isSelected
                ? 'bg-primary/20 ring-2 ring-primary scale-110 shadow-lg'
                : 'bg-muted hover:bg-muted/80 hover:scale-105'
            )}
            aria-label={label}
            aria-pressed={isSelected}
          >
            <span className="select-none" role="img" aria-hidden="true">
              {emoji}
            </span>
          </button>
        );
      })}
    </div>
  );
}

interface MoodDisplayProps {
  mood: MoodLevel;
  size?: 'sm' | 'md' | 'lg';
  showLabel?: boolean;
  className?: string;
}

export function MoodDisplay({ mood, size = 'md', showLabel = false, className }: MoodDisplayProps) {
  const { label, emoji, color } = MOOD_LEVELS[mood];

  const sizeClasses = {
    sm: 'text-xl',
    md: 'text-2xl',
    lg: 'text-4xl',
  };

  return (
    <div className={cn('flex items-center gap-2', className)}>
      <span className={sizeClasses[size]} role="img" aria-label={label}>
        {emoji}
      </span>
      {showLabel && (
        <span className={cn('font-medium', color)}>{label}</span>
      )}
    </div>
  );
}
