'use client';

import { cn } from '@/lib/utils';
import type { Exercise } from '@/types';
import { Clock, AlertTriangle, Brain, Play } from 'lucide-react';

interface ExerciseCardProps {
  exercise: Exercise;
  onSelect?: () => void;
  selected?: boolean;
  showDetails?: boolean;
}

const typeColors = {
  aerobic: 'bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 border-red-200 dark:border-red-800',
  strength: 'bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400 border-orange-200 dark:border-orange-800',
  balance: 'bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 border-blue-200 dark:border-blue-800',
  flexibility: 'bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 border-green-200 dark:border-green-800',
};

const typeIcons = {
  aerobic: '🏃',
  strength: '💪',
  balance: '🧘',
  flexibility: '🤸',
};

const difficultyColors = {
  beginner: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300',
  intermediate: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-300',
  advanced: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300',
};

export function ExerciseCard({ exercise, onSelect, selected, showDetails }: ExerciseCardProps) {
  const formatDuration = (seconds: number) => {
    const mins = Math.round(seconds / 60);
    return `${mins} min`;
  };

  return (
    <button
      onClick={onSelect}
      className={cn(
        'w-full text-left p-4 rounded-2xl border-2 transition-all duration-200',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2',
        selected
          ? 'border-primary bg-primary/5 shadow-lg scale-[1.02]'
          : 'border-border bg-card hover:border-primary/50 hover:shadow-md active:scale-[0.98]',
        onSelect && 'cursor-pointer'
      )}
      disabled={!onSelect}
    >
      <div className="flex items-start gap-4">
        {/* Type Icon */}
        <div className={cn(
          'w-14 h-14 rounded-xl flex items-center justify-center text-2xl shrink-0',
          typeColors[exercise.type]
        )}>
          {typeIcons[exercise.type]}
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <h3 className="font-semibold text-foreground">{exercise.name}</h3>
            <span className={cn(
              'text-xs px-2 py-0.5 rounded-full capitalize',
              difficultyColors[exercise.difficulty]
            )}>
              {exercise.difficulty}
            </span>
          </div>

          <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
            {exercise.description}
          </p>

          <div className="flex items-center gap-4 mt-2 flex-wrap">
            <span className="flex items-center gap-1 text-sm text-muted-foreground">
              <Clock className="w-4 h-4" />
              {formatDuration(exercise.durationSeconds)}
            </span>

            {exercise.requiresOnState && (
              <span className="flex items-center gap-1 text-sm text-amber-600 dark:text-amber-400">
                <AlertTriangle className="w-4 h-4" />
                On-state only
              </span>
            )}

            {exercise.dualTaskCompatible && (
              <span className="flex items-center gap-1 text-sm text-purple-600 dark:text-purple-400">
                <Brain className="w-4 h-4" />
                Dual-task
              </span>
            )}
          </div>
        </div>

        {/* Action indicator */}
        {onSelect && (
          <div className={cn(
            'w-10 h-10 rounded-full flex items-center justify-center shrink-0',
            selected ? 'bg-primary text-primary-foreground' : 'bg-muted'
          )}>
            {selected ? (
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
            ) : (
              <Play className="w-5 h-5 text-muted-foreground" />
            )}
          </div>
        )}
      </div>

      {/* Expanded details */}
      {showDetails && (
        <div className="mt-4 pt-4 border-t border-border space-y-3">
          {/* PD Benefits */}
          <div>
            <h4 className="text-sm font-medium text-foreground mb-2">PD Benefits</h4>
            <ul className="space-y-1">
              {exercise.pdBenefits.map((benefit, i) => (
                <li key={i} className="text-sm text-muted-foreground flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  {benefit}
                </li>
              ))}
            </ul>
          </div>

          {/* Safety Tips */}
          {exercise.safetyTips.length > 0 && (
            <div>
              <h4 className="text-sm font-medium text-foreground mb-2">Safety Tips</h4>
              <ul className="space-y-1">
                {exercise.safetyTips.map((tip, i) => (
                  <li key={i} className="text-sm text-muted-foreground flex items-start gap-2">
                    <span className="text-amber-500 mt-1">⚠</span>
                    {tip}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </button>
  );
}
