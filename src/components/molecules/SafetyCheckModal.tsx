'use client';

import { useState } from 'react';
import { Modal } from '@/components/ui/Modal';
import { Button } from '@/components/ui/Button';
import { Switch } from '@/components/ui/Switch';
import { cn } from '@/lib/utils';
import { AlertTriangle, Shield, Check, X } from 'lucide-react';

interface SafetyCheckModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (passed: boolean) => void;
  exerciseRequiresOnState: boolean;
}

const safetyChecks = [
  {
    id: 'medication',
    label: 'I have taken my Parkinson\'s medication',
    description: 'Exercise is most effective during "ON" periods',
    required: true,
  },
  {
    id: 'feeling-well',
    label: 'I am feeling well enough to exercise',
    description: 'No dizziness, extreme fatigue, or unusual symptoms',
    required: true,
  },
  {
    id: 'hydrated',
    label: 'I am hydrated and have water nearby',
    description: 'Stay hydrated during exercise',
    required: false,
  },
  {
    id: 'safe-space',
    label: 'I have a safe space to exercise',
    description: 'Clear area, support nearby if needed',
    required: false,
  },
  {
    id: 'emergency-contact',
    label: 'Someone knows I am exercising',
    description: 'Or I have my phone nearby for emergencies',
    required: false,
  },
];

export function SafetyCheckModal({
  isOpen,
  onClose,
  onConfirm,
  exerciseRequiresOnState,
}: SafetyCheckModalProps) {
  const [checks, setChecks] = useState<Record<string, boolean>>({});

  const handleToggle = (checkId: string) => {
    setChecks(prev => ({ ...prev, [checkId]: !prev[checkId] }));
  };

  const requiredChecksPassed = safetyChecks
    .filter(c => c.required)
    .every(c => checks[c.id]);

  const allChecksPassed = safetyChecks.every(c => checks[c.id]);

  const handleProceed = () => {
    onConfirm(allChecksPassed);
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Safety Check" size="lg">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-start gap-4 p-4 rounded-xl bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800">
          <Shield className="w-8 h-8 text-amber-600 dark:text-amber-400 shrink-0" />
          <div>
            <h3 className="font-semibold text-amber-800 dark:text-amber-200">
              Before You Begin
            </h3>
            <p className="text-sm text-amber-700 dark:text-amber-300 mt-1">
              Please confirm these safety items to ensure a safe workout.
              {exerciseRequiresOnState && (
                <span className="block mt-1 font-medium">
                  This exercise is recommended during medication "ON" periods.
                </span>
              )}
            </p>
          </div>
        </div>

        {/* Safety Checks */}
        <div className="space-y-3">
          {safetyChecks.map((check) => (
            <button
              key={check.id}
              onClick={() => handleToggle(check.id)}
              className={cn(
                'w-full flex items-center gap-4 p-4 rounded-xl border-2 transition-all text-left',
                'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary',
                checks[check.id]
                  ? 'border-green-500 bg-green-50 dark:bg-green-900/20'
                  : 'border-border bg-card hover:border-primary/50'
              )}
            >
              <div className={cn(
                'w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-colors',
                checks[check.id]
                  ? 'bg-green-500 text-white'
                  : 'bg-muted text-muted-foreground'
              )}>
                {checks[check.id] ? (
                  <Check className="w-5 h-5" />
                ) : (
                  <div className="w-4 h-4 rounded-full border-2 border-current" />
                )}
              </div>

              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <span className={cn(
                    'font-medium',
                    checks[check.id] ? 'text-green-700 dark:text-green-300' : 'text-foreground'
                  )}>
                    {check.label}
                  </span>
                  {check.required && (
                    <span className="text-xs text-red-500 font-medium">Required</span>
                  )}
                </div>
                <p className="text-sm text-muted-foreground mt-0.5">
                  {check.description}
                </p>
              </div>
            </button>
          ))}
        </div>

        {/* Warning if required checks not passed */}
        {!requiredChecksPassed && (
          <div className="flex items-start gap-3 p-4 rounded-xl bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800">
            <AlertTriangle className="w-5 h-5 text-red-600 dark:text-red-400 shrink-0 mt-0.5" />
            <p className="text-sm text-red-700 dark:text-red-300">
              Please confirm all required safety checks before proceeding.
            </p>
          </div>
        )}

        {/* Actions */}
        <div className="flex gap-3 pt-2">
          <Button variant="outline" onClick={onClose} className="flex-1">
            <X className="w-5 h-5 mr-2" />
            Cancel
          </Button>
          <Button
            onClick={handleProceed}
            disabled={!requiredChecksPassed}
            className="flex-1"
          >
            <Check className="w-5 h-5 mr-2" />
            Start Exercise
          </Button>
        </div>
      </div>
    </Modal>
  );
}
