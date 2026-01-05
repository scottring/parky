'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { SymptomRatingSlider } from './SymptomRatingSlider';
import { cn } from '@/lib/utils';
import type { SymptomLog, MotorSymptoms, NonMotorSymptoms, CognitionSymptoms, MedicationState } from '@/types';
import { Activity, Brain, HeartPulse, Star, ChevronDown, ChevronUp } from 'lucide-react';

interface SymptomCheckInProps {
  currentMedicationState?: MedicationState;
  onSubmit: (log: Omit<SymptomLog, 'id' | 'createdAt'>) => Promise<void>;
  isLoading?: boolean;
}

const defaultMotorSymptoms: MotorSymptoms = {
  tremor: 0,
  rigidity: 0,
  bradykinesia: 0,
  gaitDifficulty: 0,
  balance: 0,
  dyskinesia: 0,
};

const defaultNonMotorSymptoms: NonMotorSymptoms = {
  fatigue: 0,
  pain: 0,
  constipation: 0,
  urinaryUrgency: 0,
  dizziness: 0,
  drooling: 0,
  swallowing: 0,
  speech: 0,
};

const defaultCognitionSymptoms: CognitionSymptoms = {
  concentration: 0,
  memory: 0,
  wordFinding: 0,
};

const motorSymptomLabels: Record<keyof MotorSymptoms, { label: string; description: string }> = {
  tremor: { label: 'Tremor', description: 'Shaking or trembling' },
  rigidity: { label: 'Rigidity', description: 'Muscle stiffness' },
  bradykinesia: { label: 'Slowness', description: 'Slow movement (bradykinesia)' },
  gaitDifficulty: { label: 'Walking', description: 'Difficulty walking' },
  balance: { label: 'Balance', description: 'Balance problems' },
  dyskinesia: { label: 'Dyskinesia', description: 'Involuntary movements' },
};

const nonMotorSymptomLabels: Record<keyof NonMotorSymptoms, { label: string; description: string }> = {
  fatigue: { label: 'Fatigue', description: 'Tiredness or exhaustion' },
  pain: { label: 'Pain', description: 'Body aches or discomfort' },
  constipation: { label: 'Constipation', description: 'Digestive issues' },
  urinaryUrgency: { label: 'Urinary Urgency', description: 'Bladder control' },
  dizziness: { label: 'Dizziness', description: 'Lightheadedness' },
  drooling: { label: 'Drooling', description: 'Excess saliva' },
  swallowing: { label: 'Swallowing', description: 'Difficulty swallowing' },
  speech: { label: 'Speech', description: 'Speech difficulties' },
};

const cognitionSymptomLabels: Record<keyof CognitionSymptoms, { label: string; description: string }> = {
  concentration: { label: 'Concentration', description: 'Focus and attention' },
  memory: { label: 'Memory', description: 'Short-term memory' },
  wordFinding: { label: 'Word Finding', description: 'Finding the right words' },
};

export function SymptomCheckIn({ currentMedicationState = 'unknown', onSubmit, isLoading }: SymptomCheckInProps) {
  const [motorSymptoms, setMotorSymptoms] = useState<MotorSymptoms>(defaultMotorSymptoms);
  const [nonMotorSymptoms, setNonMotorSymptoms] = useState<NonMotorSymptoms>(defaultNonMotorSymptoms);
  const [cognitionSymptoms, setCognitionSymptoms] = useState<CognitionSymptoms>(defaultCognitionSymptoms);
  const [overallRating, setOverallRating] = useState<1 | 2 | 3 | 4 | 5>(3);
  const [notes, setNotes] = useState('');

  const [expandedSections, setExpandedSections] = useState({
    motor: true,
    nonMotor: false,
    cognition: false,
  });

  const toggleSection = (section: keyof typeof expandedSections) => {
    setExpandedSections(prev => ({ ...prev, [section]: !prev[section] }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    await onSubmit({
      timestamp: new Date(),
      motorSymptoms,
      nonMotorSymptoms,
      cognition: cognitionSymptoms,
      medicationState: currentMedicationState,
      overallRating,
      notes: notes || undefined,
    });

    // Reset form
    setMotorSymptoms(defaultMotorSymptoms);
    setNonMotorSymptoms(defaultNonMotorSymptoms);
    setCognitionSymptoms(defaultCognitionSymptoms);
    setOverallRating(3);
    setNotes('');
  };

  const SectionHeader = ({
    title,
    icon: Icon,
    iconColor,
    expanded,
    onToggle,
    count,
  }: {
    title: string;
    icon: React.ElementType;
    iconColor: string;
    expanded: boolean;
    onToggle: () => void;
    count: number;
  }) => (
    <button
      type="button"
      onClick={onToggle}
      className="w-full flex items-center justify-between p-4 rounded-xl bg-muted/50 hover:bg-muted transition-colors"
    >
      <div className="flex items-center gap-3">
        <div className={cn('w-10 h-10 rounded-lg flex items-center justify-center', iconColor)}>
          <Icon className="w-5 h-5" />
        </div>
        <span className="font-medium">{title}</span>
        <span className="text-sm text-muted-foreground">({count} symptoms)</span>
      </div>
      {expanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
    </button>
  );

  return (
    <Card className="p-6">
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-rose-100 dark:bg-rose-900/30 flex items-center justify-center">
            <Activity className="w-6 h-6 text-rose-600 dark:text-rose-400" />
          </div>
          <div>
            <h3 className="text-lg font-semibold">Symptom Check-In</h3>
            <p className="text-sm text-muted-foreground">
              Rate your symptoms from 0 (none) to 4 (severe)
            </p>
          </div>
        </div>

        {/* Motor Symptoms */}
        <div className="space-y-3">
          <SectionHeader
            title="Motor Symptoms"
            icon={Activity}
            iconColor="bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400"
            expanded={expandedSections.motor}
            onToggle={() => toggleSection('motor')}
            count={Object.keys(motorSymptoms).length}
          />
          {expandedSections.motor && (
            <div className="space-y-4 pt-2">
              {(Object.keys(motorSymptoms) as Array<keyof MotorSymptoms>).map((key) => (
                <SymptomRatingSlider
                  key={key}
                  label={motorSymptomLabels[key].label}
                  description={motorSymptomLabels[key].description}
                  value={motorSymptoms[key]}
                  onChange={(value) => setMotorSymptoms(prev => ({ ...prev, [key]: value }))}
                />
              ))}
            </div>
          )}
        </div>

        {/* Non-Motor Symptoms */}
        <div className="space-y-3">
          <SectionHeader
            title="Non-Motor Symptoms"
            icon={HeartPulse}
            iconColor="bg-pink-100 dark:bg-pink-900/30 text-pink-600 dark:text-pink-400"
            expanded={expandedSections.nonMotor}
            onToggle={() => toggleSection('nonMotor')}
            count={Object.keys(nonMotorSymptoms).length}
          />
          {expandedSections.nonMotor && (
            <div className="space-y-4 pt-2">
              {(Object.keys(nonMotorSymptoms) as Array<keyof NonMotorSymptoms>).map((key) => (
                <SymptomRatingSlider
                  key={key}
                  label={nonMotorSymptomLabels[key].label}
                  description={nonMotorSymptomLabels[key].description}
                  value={nonMotorSymptoms[key]}
                  onChange={(value) => setNonMotorSymptoms(prev => ({ ...prev, [key]: value }))}
                />
              ))}
            </div>
          )}
        </div>

        {/* Cognition Symptoms */}
        <div className="space-y-3">
          <SectionHeader
            title="Cognition"
            icon={Brain}
            iconColor="bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400"
            expanded={expandedSections.cognition}
            onToggle={() => toggleSection('cognition')}
            count={Object.keys(cognitionSymptoms).length}
          />
          {expandedSections.cognition && (
            <div className="space-y-4 pt-2">
              {(Object.keys(cognitionSymptoms) as Array<keyof CognitionSymptoms>).map((key) => (
                <SymptomRatingSlider
                  key={key}
                  label={cognitionSymptomLabels[key].label}
                  description={cognitionSymptomLabels[key].description}
                  value={cognitionSymptoms[key]}
                  onChange={(value) => setCognitionSymptoms(prev => ({ ...prev, [key]: value }))}
                />
              ))}
            </div>
          )}
        </div>

        {/* Overall Rating */}
        <div className="space-y-3">
          <label className="text-sm font-medium flex items-center gap-2">
            <Star className="w-4 h-4 text-amber-500" />
            Overall, how are you feeling?
          </label>
          <div className="flex gap-2">
            {([1, 2, 3, 4, 5] as const).map((rating) => (
              <button
                key={rating}
                type="button"
                onClick={() => setOverallRating(rating)}
                className={cn(
                  'flex-1 py-4 rounded-xl border-2 transition-all flex flex-col items-center',
                  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary',
                  overallRating === rating
                    ? 'bg-primary text-primary-foreground border-primary scale-105'
                    : 'bg-muted/50 border-transparent hover:bg-muted'
                )}
              >
                <span className="text-2xl mb-1">
                  {rating === 1 ? '😔' : rating === 2 ? '😕' : rating === 3 ? '😐' : rating === 4 ? '🙂' : '😊'}
                </span>
                <span className="text-xs">{rating}</span>
              </button>
            ))}
          </div>
          <p className="text-xs text-muted-foreground text-center">
            1 = Very poor, 5 = Excellent
          </p>
        </div>

        {/* Notes */}
        <div className="space-y-2">
          <label className="text-sm font-medium">Notes (optional)</label>
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Any additional observations..."
            rows={3}
            className={cn(
              'w-full px-4 py-3 rounded-xl border border-border bg-background',
              'focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent',
              'resize-none'
            )}
          />
        </div>

        <Button type="submit" isLoading={isLoading} className="w-full" size="lg">
          Submit Check-In
        </Button>
      </form>
    </Card>
  );
}
