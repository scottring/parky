'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { MoodSelector } from '@/components/molecules/MoodSelector';
import { useMoodEntries, moodToScore } from '@/hooks/useMentalHealth';
import { COMMON_EMOTIONS, COPING_STRATEGIES } from '@/types/mentalHealth.types';
import { cn } from '@/lib/utils';
import type { MoodLevel } from '@/types';
import {
  ArrowLeft,
  Save,
  Heart,
  Zap,
  Frown,
  Meh,
  ChevronRight,
  ChevronLeft,
} from 'lucide-react';

type Step = 'mood' | 'emotions' | 'scales' | 'coping';

export default function MoodCheckInPage() {
  const router = useRouter();
  const { saveMoodEntry } = useMoodEntries();
  const [isSaving, setIsSaving] = useState(false);
  const [currentStep, setCurrentStep] = useState<Step>('mood');

  // Form state
  const [mood, setMood] = useState<MoodLevel | null>(null);
  const [emotions, setEmotions] = useState<string[]>([]);
  const [anxietyLevel, setAnxietyLevel] = useState<0 | 1 | 2 | 3 | 4>(0);
  const [depressionLevel, setDepressionLevel] = useState<0 | 1 | 2 | 3 | 4>(0);
  const [apathyLevel, setApathyLevel] = useState<0 | 1 | 2 | 3 | 4>(0);
  const [selfEfficacy, setSelfEfficacy] = useState<1 | 2 | 3 | 4 | 5>(3);
  const [copingStrategies, setCopingStrategies] = useState<string[]>([]);
  const [notes, setNotes] = useState('');

  const steps: Step[] = ['mood', 'emotions', 'scales', 'coping'];
  const currentStepIndex = steps.indexOf(currentStep);

  const toggleEmotion = (emotion: string) => {
    setEmotions(prev =>
      prev.includes(emotion)
        ? prev.filter(e => e !== emotion)
        : [...prev, emotion]
    );
  };

  const toggleCoping = (strategy: string) => {
    setCopingStrategies(prev =>
      prev.includes(strategy)
        ? prev.filter(s => s !== strategy)
        : [...prev, strategy]
    );
  };

  const canProceed = () => {
    if (currentStep === 'mood') return mood !== null;
    if (currentStep === 'emotions') return emotions.length > 0;
    return true;
  };

  const nextStep = () => {
    const nextIndex = currentStepIndex + 1;
    if (nextIndex < steps.length) {
      setCurrentStep(steps[nextIndex]);
    }
  };

  const prevStep = () => {
    const prevIndex = currentStepIndex - 1;
    if (prevIndex >= 0) {
      setCurrentStep(steps[prevIndex]);
    }
  };

  const handleSave = async () => {
    if (!mood) return;

    setIsSaving(true);
    try {
      await saveMoodEntry({
        timestamp: new Date(),
        mood,
        moodScore: moodToScore(mood),
        emotions,
        anxietyLevel,
        depressionLevel,
        apathyLevel,
        selfEfficacyScore: selfEfficacy,
        copingStrategiesUsed: copingStrategies,
        notes: notes || undefined,
      });

      router.push('/mental-health');
    } finally {
      setIsSaving(false);
    }
  };

  const ScaleSelector = ({
    label,
    value,
    onChange,
    icon: Icon,
    lowLabel = 'None',
    highLabel = 'Severe',
  }: {
    label: string;
    value: number;
    onChange: (val: 0 | 1 | 2 | 3 | 4) => void;
    icon: React.ElementType;
    lowLabel?: string;
    highLabel?: string;
  }) => (
    <div className="space-y-3">
      <div className="flex items-center gap-2">
        <Icon className="w-5 h-5 text-muted-foreground" />
        <span className="font-medium">{label}</span>
      </div>
      <div className="flex gap-2">
        {[0, 1, 2, 3, 4].map((level) => (
          <button
            key={level}
            type="button"
            onClick={() => onChange(level as 0 | 1 | 2 | 3 | 4)}
            className={cn(
              'flex-1 h-14 rounded-xl font-bold transition-all',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary',
              value === level
                ? 'bg-mental text-white scale-105 shadow-md'
                : 'bg-muted hover:bg-muted/80'
            )}
          >
            {level}
          </button>
        ))}
      </div>
      <div className="flex justify-between text-xs text-muted-foreground">
        <span>{lowLabel}</span>
        <span>{highLabel}</span>
      </div>
    </div>
  );

  return (
    <div className="space-y-6 pb-8">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Link href="/mental-health">
          <Button variant="ghost" size="sm" className="rounded-full w-10 h-10 p-0">
            <ArrowLeft className="w-5 h-5" />
          </Button>
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-foreground">Mood Check-In</h1>
          <p className="text-muted-foreground">How are you feeling?</p>
        </div>
      </div>

      {/* Progress Indicator */}
      <div className="flex gap-2">
        {steps.map((step, index) => (
          <div
            key={step}
            className={cn(
              'flex-1 h-2 rounded-full transition-colors',
              index <= currentStepIndex ? 'bg-mental' : 'bg-muted'
            )}
          />
        ))}
      </div>

      {/* Step Content */}
      {currentStep === 'mood' && (
        <Card className="p-6">
          <h2 className="text-lg font-semibold text-center mb-6">
            How is your overall mood right now?
          </h2>
          <MoodSelector value={mood} onChange={setMood} size="lg" />
        </Card>
      )}

      {currentStep === 'emotions' && (
        <Card className="p-6">
          <h2 className="text-lg font-semibold mb-4">
            What emotions are you feeling?
          </h2>
          <p className="text-sm text-muted-foreground mb-4">
            Select all that apply
          </p>
          <div className="flex flex-wrap gap-2">
            {COMMON_EMOTIONS.map((emotion) => (
              <button
                key={emotion}
                type="button"
                onClick={() => toggleEmotion(emotion)}
                className={cn(
                  'px-4 py-3 rounded-xl text-sm font-medium transition-all',
                  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary',
                  emotions.includes(emotion)
                    ? 'bg-mental text-white'
                    : 'bg-muted hover:bg-muted/80'
                )}
              >
                {emotion}
              </button>
            ))}
          </div>
        </Card>
      )}

      {currentStep === 'scales' && (
        <Card className="p-6 space-y-8">
          <h2 className="text-lg font-semibold">
            Rate your symptoms (0-4)
          </h2>

          <ScaleSelector
            label="Anxiety Level"
            value={anxietyLevel}
            onChange={setAnxietyLevel}
            icon={Zap}
            lowLabel="None"
            highLabel="Severe"
          />

          <ScaleSelector
            label="Depression Level"
            value={depressionLevel}
            onChange={setDepressionLevel}
            icon={Frown}
            lowLabel="None"
            highLabel="Severe"
          />

          <ScaleSelector
            label="Apathy Level"
            value={apathyLevel}
            onChange={setApathyLevel}
            icon={Meh}
            lowLabel="Motivated"
            highLabel="No motivation"
          />

          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Heart className="w-5 h-5 text-muted-foreground" />
              <span className="font-medium">Self-Efficacy</span>
            </div>
            <p className="text-sm text-muted-foreground">
              How capable do you feel of managing daily tasks?
            </p>
            <div className="flex gap-2">
              {[1, 2, 3, 4, 5].map((level) => (
                <button
                  key={level}
                  type="button"
                  onClick={() => setSelfEfficacy(level as 1 | 2 | 3 | 4 | 5)}
                  className={cn(
                    'flex-1 h-14 rounded-xl font-bold transition-all',
                    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary',
                    selfEfficacy === level
                      ? 'bg-success text-white scale-105 shadow-md'
                      : 'bg-muted hover:bg-muted/80'
                  )}
                >
                  {level}
                </button>
              ))}
            </div>
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>Not at all</span>
              <span>Very capable</span>
            </div>
          </div>
        </Card>
      )}

      {currentStep === 'coping' && (
        <Card className="p-6 space-y-6">
          <div>
            <h2 className="text-lg font-semibold mb-2">
              Coping Strategies Used
            </h2>
            <p className="text-sm text-muted-foreground mb-4">
              What helped you today? (optional)
            </p>
            <div className="flex flex-wrap gap-2">
              {COPING_STRATEGIES.map((strategy) => (
                <button
                  key={strategy}
                  type="button"
                  onClick={() => toggleCoping(strategy)}
                  className={cn(
                    'px-4 py-3 rounded-xl text-sm font-medium transition-all',
                    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary',
                    copingStrategies.includes(strategy)
                      ? 'bg-success text-white'
                      : 'bg-muted hover:bg-muted/80'
                  )}
                >
                  {strategy}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">
              Additional Notes (optional)
            </label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Any other thoughts or observations..."
              rows={4}
              className={cn(
                'w-full px-4 py-3 rounded-xl border border-border bg-background',
                'focus:outline-none focus:ring-2 focus:ring-primary',
                'placeholder:text-muted-foreground',
                'resize-none'
              )}
            />
          </div>
        </Card>
      )}

      {/* Navigation */}
      <div className="flex gap-4">
        {currentStepIndex > 0 && (
          <Button variant="outline" onClick={prevStep} className="flex-1">
            <ChevronLeft className="w-5 h-5 mr-2" />
            Back
          </Button>
        )}

        {currentStepIndex < steps.length - 1 ? (
          <Button
            onClick={nextStep}
            disabled={!canProceed()}
            className="flex-1"
          >
            Next
            <ChevronRight className="w-5 h-5 ml-2" />
          </Button>
        ) : (
          <Button
            onClick={handleSave}
            disabled={!mood}
            isLoading={isSaving}
            className="flex-1"
          >
            <Save className="w-5 h-5 mr-2" />
            Save Check-In
          </Button>
        )}
      </div>
    </div>
  );
}
