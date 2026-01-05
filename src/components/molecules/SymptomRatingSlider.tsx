'use client';

import { cn } from '@/lib/utils';
import { SYMPTOM_SEVERITY_LABELS } from '@/types/medication.types';

interface SymptomRatingSliderProps {
  label: string;
  value: 0 | 1 | 2 | 3 | 4;
  onChange: (value: 0 | 1 | 2 | 3 | 4) => void;
  description?: string;
  disabled?: boolean;
}

const severityColors = {
  0: 'bg-gray-200 dark:bg-gray-700',
  1: 'bg-green-400',
  2: 'bg-yellow-400',
  3: 'bg-orange-400',
  4: 'bg-red-500',
};

const severityButtonColors = {
  0: 'bg-gray-100 hover:bg-gray-200 dark:bg-gray-800 dark:hover:bg-gray-700 border-gray-300',
  1: 'bg-green-100 hover:bg-green-200 dark:bg-green-900/30 dark:hover:bg-green-900/50 border-green-400',
  2: 'bg-yellow-100 hover:bg-yellow-200 dark:bg-yellow-900/30 dark:hover:bg-yellow-900/50 border-yellow-400',
  3: 'bg-orange-100 hover:bg-orange-200 dark:bg-orange-900/30 dark:hover:bg-orange-900/50 border-orange-400',
  4: 'bg-red-100 hover:bg-red-200 dark:bg-red-900/30 dark:hover:bg-red-900/50 border-red-500',
};

export function SymptomRatingSlider({
  label,
  value,
  onChange,
  description,
  disabled = false,
}: SymptomRatingSliderProps) {
  const levels: Array<0 | 1 | 2 | 3 | 4> = [0, 1, 2, 3, 4];

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <div>
          <span className="font-medium text-foreground">{label}</span>
          {description && (
            <p className="text-xs text-muted-foreground">{description}</p>
          )}
        </div>
        <span className={cn(
          'px-3 py-1 rounded-full text-sm font-medium',
          severityButtonColors[value]
        )}>
          {SYMPTOM_SEVERITY_LABELS[value]}
        </span>
      </div>

      <div className="flex gap-2">
        {levels.map((level) => (
          <button
            key={level}
            onClick={() => onChange(level)}
            disabled={disabled}
            aria-label={`${label}: ${SYMPTOM_SEVERITY_LABELS[level]}`}
            aria-pressed={value === level}
            className={cn(
              'flex-1 min-h-[52px] rounded-xl border-2 transition-all duration-200',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2',
              disabled && 'opacity-50 cursor-not-allowed',
              value === level
                ? `${severityButtonColors[level]} border-current ring-2 ring-offset-2 scale-105`
                : 'bg-muted/50 border-transparent hover:bg-muted active:scale-95'
            )}
          >
            <span className="text-sm font-medium">{level}</span>
          </button>
        ))}
      </div>

      {/* Progress bar visualization */}
      <div className="h-2 bg-muted rounded-full overflow-hidden">
        <div
          className={cn('h-full transition-all duration-300', severityColors[value])}
          style={{ width: `${(value / 4) * 100}%` }}
        />
      </div>
    </div>
  );
}
