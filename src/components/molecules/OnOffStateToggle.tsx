'use client';

import { cn } from '@/lib/utils';
import type { MedicationState } from '@/types';

interface OnOffStateToggleProps {
  currentState: MedicationState | null;
  onStateChange: (state: 'on' | 'off' | 'dyskinesia') => void;
  disabled?: boolean;
  showLabels?: boolean;
}

const stateConfig = {
  on: {
    label: 'ON',
    description: 'Medication working well',
    color: 'bg-green-500',
    hoverColor: 'hover:bg-green-600',
    activeColor: 'ring-green-500',
    icon: '✓',
  },
  off: {
    label: 'OFF',
    description: 'Medication wearing off',
    color: 'bg-amber-500',
    hoverColor: 'hover:bg-amber-600',
    activeColor: 'ring-amber-500',
    icon: '○',
  },
  dyskinesia: {
    label: 'DYSKINESIA',
    description: 'Involuntary movements',
    color: 'bg-rose-500',
    hoverColor: 'hover:bg-rose-600',
    activeColor: 'ring-rose-500',
    icon: '~',
  },
};

export function OnOffStateToggle({
  currentState,
  onStateChange,
  disabled = false,
  showLabels = true,
}: OnOffStateToggleProps) {
  return (
    <div className="space-y-4">
      {showLabels && (
        <p className="text-sm text-muted-foreground text-center">
          How are you feeling right now?
        </p>
      )}

      <div className="grid grid-cols-3 gap-4">
        {(Object.keys(stateConfig) as Array<'on' | 'off' | 'dyskinesia'>).map((state) => {
          const config = stateConfig[state];
          const isActive = currentState === state;

          return (
            <button
              key={state}
              onClick={() => onStateChange(state)}
              disabled={disabled}
              aria-pressed={isActive}
              aria-label={`${config.label}: ${config.description}`}
              className={cn(
                'relative flex flex-col items-center justify-center',
                'min-h-[100px] min-w-[100px]',
                'rounded-2xl border-2 transition-all duration-200',
                'focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-offset-2',
                disabled && 'opacity-50 cursor-not-allowed',
                isActive
                  ? `${config.color} border-transparent text-white ring-4 ${config.activeColor} ring-offset-2 scale-105`
                  : `bg-card border-border text-foreground ${config.hoverColor} hover:text-white active:scale-95`
              )}
            >
              <span className="text-3xl font-bold mb-1" aria-hidden="true">
                {config.icon}
              </span>
              <span className="text-lg font-semibold">{config.label}</span>
              {showLabels && (
                <span className={cn(
                  'text-xs mt-1 px-2 text-center leading-tight',
                  isActive ? 'text-white/80' : 'text-muted-foreground'
                )}>
                  {config.description}
                </span>
              )}

              {isActive && (
                <span className="absolute -top-2 -right-2 flex h-6 w-6 items-center justify-center rounded-full bg-white text-green-600 shadow-lg">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
