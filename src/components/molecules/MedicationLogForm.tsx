'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Card } from '@/components/ui/Card';
import { cn } from '@/lib/utils';
import { COMMON_PD_MEDICATIONS } from '@/types/medication.types';
import type { MedicationLog } from '@/types';
import { Clock, Pill, Star, X } from 'lucide-react';

interface MedicationLogFormProps {
  onSubmit: (log: Omit<MedicationLog, 'id' | 'createdAt'>) => Promise<void>;
  onCancel?: () => void;
  isLoading?: boolean;
}

export function MedicationLogForm({ onSubmit, onCancel, isLoading }: MedicationLogFormProps) {
  const [medication, setMedication] = useState('');
  const [dosage, setDosage] = useState('');
  const [takenOnTime, setTakenOnTime] = useState(true);
  const [effectiveness, setEffectiveness] = useState<1 | 2 | 3 | 4 | 5 | undefined>(undefined);
  const [notes, setNotes] = useState('');
  const [showMedList, setShowMedList] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!medication) return;

    await onSubmit({
      timestamp: new Date(),
      medication,
      dosage,
      scheduled: true,
      takenOnTime,
      effectivenessRating: effectiveness,
      notes: notes || undefined,
    });

    // Reset form
    setMedication('');
    setDosage('');
    setTakenOnTime(true);
    setEffectiveness(undefined);
    setNotes('');
  };

  return (
    <Card className="p-6">
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold flex items-center gap-2">
            <Pill className="w-5 h-5 text-medication" />
            Log Medication
          </h3>
          {onCancel && (
            <button
              type="button"
              onClick={onCancel}
              className="p-2 rounded-full hover:bg-muted transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* Medication Selection */}
        <div className="space-y-2">
          <label className="text-sm font-medium">Medication *</label>
          <div className="relative">
            <Input
              value={medication}
              onChange={(e) => setMedication(e.target.value)}
              onFocus={() => setShowMedList(true)}
              placeholder="Select or type medication"
              required
            />
            {showMedList && (
              <div className="absolute z-10 w-full mt-2 bg-card border border-border rounded-xl shadow-lg max-h-60 overflow-auto">
                {COMMON_PD_MEDICATIONS.filter(med =>
                  med.toLowerCase().includes(medication.toLowerCase())
                ).map((med) => (
                  <button
                    key={med}
                    type="button"
                    onClick={() => {
                      setMedication(med);
                      setShowMedList(false);
                    }}
                    className="w-full px-4 py-3 text-left hover:bg-muted transition-colors first:rounded-t-xl last:rounded-b-xl"
                  >
                    {med}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => setShowMedList(false)}
                  className="w-full px-4 py-3 text-left text-muted-foreground hover:bg-muted transition-colors border-t"
                >
                  Use custom: "{medication}"
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Dosage */}
        <Input
          label="Dosage"
          value={dosage}
          onChange={(e) => setDosage(e.target.value)}
          placeholder="e.g., 100mg"
        />

        {/* Taken On Time */}
        <div className="space-y-2">
          <label className="text-sm font-medium flex items-center gap-2">
            <Clock className="w-4 h-4" />
            Timing
          </label>
          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => setTakenOnTime(true)}
              className={cn(
                'flex-1 py-4 px-6 rounded-xl border-2 transition-all',
                'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary',
                takenOnTime
                  ? 'bg-green-100 dark:bg-green-900/30 border-green-500 text-green-700 dark:text-green-300'
                  : 'bg-muted/50 border-transparent hover:bg-muted'
              )}
            >
              On Time
            </button>
            <button
              type="button"
              onClick={() => setTakenOnTime(false)}
              className={cn(
                'flex-1 py-4 px-6 rounded-xl border-2 transition-all',
                'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary',
                !takenOnTime
                  ? 'bg-amber-100 dark:bg-amber-900/30 border-amber-500 text-amber-700 dark:text-amber-300'
                  : 'bg-muted/50 border-transparent hover:bg-muted'
              )}
            >
              Late
            </button>
          </div>
        </div>

        {/* Effectiveness Rating */}
        <div className="space-y-2">
          <label className="text-sm font-medium flex items-center gap-2">
            <Star className="w-4 h-4" />
            Effectiveness (optional)
          </label>
          <div className="flex gap-2">
            {([1, 2, 3, 4, 5] as const).map((rating) => (
              <button
                key={rating}
                type="button"
                onClick={() => setEffectiveness(effectiveness === rating ? undefined : rating)}
                className={cn(
                  'flex-1 py-4 rounded-xl border-2 transition-all',
                  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary',
                  effectiveness === rating
                    ? 'bg-primary text-primary-foreground border-primary'
                    : 'bg-muted/50 border-transparent hover:bg-muted'
                )}
              >
                {rating}
              </button>
            ))}
          </div>
          <p className="text-xs text-muted-foreground text-center">
            1 = Not effective, 5 = Very effective
          </p>
        </div>

        {/* Notes */}
        <div className="space-y-2">
          <label className="text-sm font-medium">Notes (optional)</label>
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Any side effects or observations..."
            rows={3}
            className={cn(
              'w-full px-4 py-3 rounded-xl border border-border bg-background',
              'focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent',
              'resize-none'
            )}
          />
        </div>

        {/* Submit */}
        <div className="flex gap-3">
          {onCancel && (
            <Button type="button" variant="outline" onClick={onCancel} className="flex-1">
              Cancel
            </Button>
          )}
          <Button type="submit" isLoading={isLoading} className="flex-1">
            Log Medication
          </Button>
        </div>
      </form>
    </Card>
  );
}
