'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Card } from '@/components/ui/Card';
import { cn } from '@/lib/utils';
import type { DBSSettings } from '@/types';
import { Zap, Save } from 'lucide-react';

interface DBSSettingsFormProps {
  currentSettings?: DBSSettings | null;
  onSubmit: (settings: Omit<DBSSettings, 'id' | 'createdAt' | 'updatedAt'>) => Promise<void>;
  isLoading?: boolean;
}

interface SideSettings {
  amplitude: string;
  pulseWidth: string;
  frequency: string;
  contact: string;
}

export function DBSSettingsForm({ currentSettings, onSubmit, isLoading }: DBSSettingsFormProps) {
  const [leftSide, setLeftSide] = useState<SideSettings>({
    amplitude: currentSettings?.leftAmplitude.toString() || '',
    pulseWidth: currentSettings?.leftPulseWidth.toString() || '',
    frequency: currentSettings?.leftFrequency.toString() || '',
    contact: currentSettings?.leftContact || '',
  });

  const [rightSide, setRightSide] = useState<SideSettings>({
    amplitude: currentSettings?.rightAmplitude.toString() || '',
    pulseWidth: currentSettings?.rightPulseWidth.toString() || '',
    frequency: currentSettings?.rightFrequency.toString() || '',
    contact: currentSettings?.rightContact || '',
  });

  const [changedBy, setChangedBy] = useState<'clinic' | 'patient'>('patient');
  const [reason, setReason] = useState('');
  const [notes, setNotes] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    await onSubmit({
      timestamp: new Date(),
      leftAmplitude: parseFloat(leftSide.amplitude) || 0,
      leftPulseWidth: parseFloat(leftSide.pulseWidth) || 0,
      leftFrequency: parseFloat(leftSide.frequency) || 0,
      leftContact: leftSide.contact,
      rightAmplitude: parseFloat(rightSide.amplitude) || 0,
      rightPulseWidth: parseFloat(rightSide.pulseWidth) || 0,
      rightFrequency: parseFloat(rightSide.frequency) || 0,
      rightContact: rightSide.contact,
      isCurrentSetting: true,
      changedBy,
      reason: reason || undefined,
      notes: notes || undefined,
    });
  };

  const SideInputs = ({
    side,
    values,
    onChange
  }: {
    side: 'Left' | 'Right';
    values: SideSettings;
    onChange: (values: SideSettings) => void;
  }) => (
    <div className="space-y-4">
      <h4 className="font-medium text-foreground flex items-center gap-2">
        <span className={cn(
          'w-3 h-3 rounded-full',
          side === 'Left' ? 'bg-blue-500' : 'bg-purple-500'
        )} />
        {side} Side
      </h4>

      <div className="grid grid-cols-2 gap-3">
        <Input
          label="Amplitude (mA)"
          type="number"
          step="0.1"
          value={values.amplitude}
          onChange={(e) => onChange({ ...values, amplitude: e.target.value })}
          placeholder="e.g., 3.0"
        />
        <Input
          label="Pulse Width (μs)"
          type="number"
          value={values.pulseWidth}
          onChange={(e) => onChange({ ...values, pulseWidth: e.target.value })}
          placeholder="e.g., 60"
        />
        <Input
          label="Frequency (Hz)"
          type="number"
          value={values.frequency}
          onChange={(e) => onChange({ ...values, frequency: e.target.value })}
          placeholder="e.g., 130"
        />
        <Input
          label="Contact"
          value={values.contact}
          onChange={(e) => onChange({ ...values, contact: e.target.value })}
          placeholder="e.g., C+1-"
        />
      </div>
    </div>
  );

  return (
    <Card className="p-6">
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center">
            <Zap className="w-6 h-6 text-purple-600 dark:text-purple-400" />
          </div>
          <div>
            <h3 className="text-lg font-semibold">DBS Settings</h3>
            <p className="text-sm text-muted-foreground">
              Record your current stimulator settings
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <SideInputs side="Left" values={leftSide} onChange={setLeftSide} />
          <SideInputs side="Right" values={rightSide} onChange={setRightSide} />
        </div>

        {/* Changed By */}
        <div className="space-y-2">
          <label className="text-sm font-medium">Changed By</label>
          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => setChangedBy('clinic')}
              className={cn(
                'flex-1 py-4 px-6 rounded-xl border-2 transition-all',
                'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary',
                changedBy === 'clinic'
                  ? 'bg-blue-100 dark:bg-blue-900/30 border-blue-500 text-blue-700 dark:text-blue-300'
                  : 'bg-muted/50 border-transparent hover:bg-muted'
              )}
            >
              Clinic
            </button>
            <button
              type="button"
              onClick={() => setChangedBy('patient')}
              className={cn(
                'flex-1 py-4 px-6 rounded-xl border-2 transition-all',
                'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary',
                changedBy === 'patient'
                  ? 'bg-green-100 dark:bg-green-900/30 border-green-500 text-green-700 dark:text-green-300'
                  : 'bg-muted/50 border-transparent hover:bg-muted'
              )}
            >
              Self-Adjusted
            </button>
          </div>
        </div>

        {/* Reason */}
        <Input
          label="Reason for Change (optional)"
          value={reason}
          onChange={(e) => setReason(e.target.value)}
          placeholder="e.g., Increased tremor, clinic adjustment"
        />

        {/* Notes */}
        <div className="space-y-2">
          <label className="text-sm font-medium">Notes (optional)</label>
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Any observations about these settings..."
            rows={3}
            className={cn(
              'w-full px-4 py-3 rounded-xl border border-border bg-background',
              'focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent',
              'resize-none'
            )}
          />
        </div>

        <Button type="submit" isLoading={isLoading} className="w-full" size="lg">
          <Save className="w-5 h-5 mr-2" />
          Save Settings
        </Button>
      </form>
    </Card>
  );
}
