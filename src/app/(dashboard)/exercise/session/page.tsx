'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { ExerciseCard } from '@/components/molecules/ExerciseCard';
import { SafetyCheckModal } from '@/components/molecules/SafetyCheckModal';
import { ExerciseTimer } from '@/components/molecules/ExerciseTimer';
import { useExerciseSessions } from '@/hooks/useExercise';
import { useOnOffStates } from '@/hooks/useMedication';
import { EXERCISE_LIBRARY } from '@/lib/data/exercises';
import { cn } from '@/lib/utils';
import type { Exercise, SessionExercise, MedicationState } from '@/types';
import {
  ArrowLeft,
  Play,
  Check,
  ChevronRight,
  ChevronLeft,
  Trophy,
  Clock,
  Dumbbell,
  X,
} from 'lucide-react';

type SessionState = 'select' | 'safety' | 'exercise' | 'rest' | 'complete';

export default function ExerciseSessionPage() {
  const router = useRouter();
  const { addSession } = useExerciseSessions();
  const { currentState } = useOnOffStates();

  const [sessionState, setSessionState] = useState<SessionState>('select');
  const [selectedExercises, setSelectedExercises] = useState<Exercise[]>([]);
  const [currentExerciseIndex, setCurrentExerciseIndex] = useState(0);
  const [completedExercises, setCompletedExercises] = useState<SessionExercise[]>([]);
  const [sessionStartTime, setSessionStartTime] = useState<Date | null>(null);
  const [safetyPassed, setSafetyPassed] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const currentExercise = selectedExercises[currentExerciseIndex];
  const isLastExercise = currentExerciseIndex === selectedExercises.length - 1;

  const toggleExercise = (exercise: Exercise) => {
    setSelectedExercises(prev => {
      const exists = prev.find(e => e.id === exercise.id);
      if (exists) {
        return prev.filter(e => e.id !== exercise.id);
      }
      return [...prev, exercise];
    });
  };

  const startSession = () => {
    if (selectedExercises.length === 0) return;

    // Check if any exercise requires on-state
    const requiresOnState = selectedExercises.some(e => e.requiresOnState);
    if (requiresOnState) {
      setSessionState('safety');
    } else {
      setSafetyPassed(true);
      setSessionStartTime(new Date());
      setSessionState('exercise');
    }
  };

  const handleSafetyConfirm = (passed: boolean) => {
    setSafetyPassed(passed);
    setSessionStartTime(new Date());
    setSessionState('exercise');
  };

  const handleExerciseComplete = () => {
    const sessionExercise: SessionExercise = {
      exerciseId: currentExercise.id,
      name: currentExercise.name,
      type: currentExercise.type,
      durationSeconds: currentExercise.durationSeconds,
      intensity: 'moderate',
      completed: true,
    };

    setCompletedExercises(prev => [...prev, sessionExercise]);

    if (isLastExercise) {
      setSessionState('complete');
    } else {
      setSessionState('rest');
    }
  };

  const handleSkipExercise = () => {
    const sessionExercise: SessionExercise = {
      exerciseId: currentExercise.id,
      name: currentExercise.name,
      type: currentExercise.type,
      durationSeconds: 0,
      intensity: 'moderate',
      completed: false,
    };

    setCompletedExercises(prev => [...prev, sessionExercise]);

    if (isLastExercise) {
      setSessionState('complete');
    } else {
      nextExercise();
    }
  };

  const nextExercise = () => {
    setCurrentExerciseIndex(prev => prev + 1);
    setSessionState('exercise');
  };

  const saveSession = async () => {
    if (!sessionStartTime) return;

    setIsSaving(true);
    try {
      const endTime = new Date();
      const durationMinutes = Math.round((endTime.getTime() - sessionStartTime.getTime()) / 60000);

      await addSession({
        date: sessionStartTime,
        startTime: sessionStartTime,
        endTime,
        durationMinutes,
        exercises: completedExercises,
        dualTaskEnabled: false,
        safetyCheckPassed: safetyPassed,
        medicationState: (currentState?.state as MedicationState) || 'unknown',
        pointsEarned: completedExercises.filter(e => e.completed).length * 10 + durationMinutes,
      });

      router.push('/exercise');
    } finally {
      setIsSaving(false);
    }
  };

  const getTotalDuration = () => {
    return selectedExercises.reduce((acc, e) => acc + e.durationSeconds, 0);
  };

  // Selection screen
  if (sessionState === 'select') {
    return (
      <div className="space-y-6 pb-8">
        {/* Header */}
        <div className="flex items-center gap-4">
          <Link href="/exercise">
            <Button variant="ghost" size="sm" className="rounded-full w-10 h-10 p-0">
              <ArrowLeft className="w-5 h-5" />
            </Button>
          </Link>
          <div className="flex-1">
            <h1 className="text-2xl font-bold text-foreground">Start Workout</h1>
            <p className="text-muted-foreground">Select exercises for your session</p>
          </div>
        </div>

        {/* Selected summary */}
        {selectedExercises.length > 0 && (
          <Card className="p-4 bg-exercise/10 border-exercise/30">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-exercise/20 flex items-center justify-center">
                  <Dumbbell className="w-5 h-5 text-exercise" />
                </div>
                <div>
                  <p className="font-semibold">{selectedExercises.length} exercises selected</p>
                  <p className="text-sm text-muted-foreground">
                    ~{Math.round(getTotalDuration() / 60)} minutes
                  </p>
                </div>
              </div>
              <Button onClick={startSession}>
                <Play className="w-5 h-5 mr-2" />
                Start
              </Button>
            </div>
          </Card>
        )}

        {/* Exercise List */}
        <div className="space-y-3">
          {EXERCISE_LIBRARY.filter(e => e.isActive).map((exercise) => (
            <ExerciseCard
              key={exercise.id}
              exercise={exercise}
              onSelect={() => toggleExercise(exercise)}
              selected={selectedExercises.some(e => e.id === exercise.id)}
            />
          ))}
        </div>
      </div>
    );
  }

  // Safety check
  if (sessionState === 'safety') {
    return (
      <SafetyCheckModal
        isOpen={true}
        onClose={() => setSessionState('select')}
        onConfirm={handleSafetyConfirm}
        exerciseRequiresOnState={selectedExercises.some(e => e.requiresOnState)}
      />
    );
  }

  // Exercise in progress
  if (sessionState === 'exercise' && currentExercise) {
    return (
      <div className="min-h-screen flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b">
          <button
            onClick={() => {
              if (confirm('End this workout session?')) {
                if (completedExercises.length > 0) {
                  setSessionState('complete');
                } else {
                  router.push('/exercise');
                }
              }
            }}
            className="p-2 rounded-full hover:bg-muted transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
          <span className="font-medium">
            Exercise {currentExerciseIndex + 1} of {selectedExercises.length}
          </span>
          <div className="w-10" /> {/* Spacer */}
        </div>

        {/* Progress */}
        <div className="h-1 bg-muted">
          <div
            className="h-full bg-exercise transition-all duration-500"
            style={{ width: `${((currentExerciseIndex) / selectedExercises.length) * 100}%` }}
          />
        </div>

        {/* Timer */}
        <div className="flex-1 flex flex-col items-center justify-center p-6">
          <ExerciseTimer
            durationSeconds={currentExercise.durationSeconds}
            exerciseName={currentExercise.name}
            onComplete={handleExerciseComplete}
            onSkip={handleSkipExercise}
          />

          {/* Instructions */}
          <div className="mt-8 max-w-md w-full">
            <Card className="p-4">
              <h4 className="font-medium mb-2">Instructions</h4>
              <ul className="space-y-2">
                {currentExercise.instructions.slice(0, 3).map((instruction, i) => (
                  <li key={i} className="text-sm text-muted-foreground flex items-start gap-2">
                    <span className="w-5 h-5 rounded-full bg-primary/20 text-primary text-xs flex items-center justify-center shrink-0 mt-0.5">
                      {i + 1}
                    </span>
                    {instruction}
                  </li>
                ))}
              </ul>
            </Card>
          </div>
        </div>
      </div>
    );
  }

  // Rest period
  if (sessionState === 'rest') {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-6">
        <div className="text-center">
          <div className="w-20 h-20 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center mx-auto mb-6">
            <Check className="w-10 h-10 text-green-600 dark:text-green-400" />
          </div>
          <h2 className="text-2xl font-bold mb-2">Great job!</h2>
          <p className="text-muted-foreground mb-8">
            Take a 30-second rest before the next exercise
          </p>

          {/* Next exercise preview */}
          {selectedExercises[currentExerciseIndex + 1] && (
            <Card className="p-4 text-left mb-8">
              <p className="text-sm text-muted-foreground mb-2">Up next:</p>
              <p className="font-semibold">{selectedExercises[currentExerciseIndex + 1].name}</p>
            </Card>
          )}

          <Button size="lg" onClick={nextExercise}>
            <ChevronRight className="w-5 h-5 mr-2" />
            Next Exercise
          </Button>
        </div>
      </div>
    );
  }

  // Complete
  if (sessionState === 'complete') {
    const completedCount = completedExercises.filter(e => e.completed).length;
    const totalDuration = completedExercises
      .filter(e => e.completed)
      .reduce((acc, e) => acc + e.durationSeconds, 0);

    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-6">
        <div className="text-center max-w-md">
          <div className="w-24 h-24 rounded-full bg-yellow-100 dark:bg-yellow-900/30 flex items-center justify-center mx-auto mb-6">
            <Trophy className="w-12 h-12 text-yellow-600 dark:text-yellow-400" />
          </div>

          <h2 className="text-3xl font-bold mb-2">Workout Complete!</h2>
          <p className="text-muted-foreground mb-8">
            Amazing work! You've completed your session.
          </p>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-4 mb-8">
            <Card className="p-4">
              <Dumbbell className="w-6 h-6 text-exercise mx-auto mb-2" />
              <p className="text-2xl font-bold">{completedCount}</p>
              <p className="text-sm text-muted-foreground">Exercises</p>
            </Card>
            <Card className="p-4">
              <Clock className="w-6 h-6 text-blue-500 mx-auto mb-2" />
              <p className="text-2xl font-bold">{Math.round(totalDuration / 60)}</p>
              <p className="text-sm text-muted-foreground">Minutes</p>
            </Card>
          </div>

          <Button size="lg" onClick={saveSession} isLoading={isSaving} className="w-full">
            <Check className="w-5 h-5 mr-2" />
            Save & Finish
          </Button>
        </div>
      </div>
    );
  }

  return null;
}
