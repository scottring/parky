'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { ExerciseCard } from '@/components/molecules/ExerciseCard';
import { useExerciseRoutines } from '@/hooks/useExercise';
import { EXERCISE_LIBRARY, WEEKLY_EXERCISE_GOAL_MINUTES } from '@/lib/data/exercises';
import { cn } from '@/lib/utils';
import type { Exercise, RoutineExercise, ExerciseType } from '@/types';
import {
  ArrowLeft,
  Plus,
  Save,
  Trash2,
  GripVertical,
  Calendar,
  Clock,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export default function RoutineBuilderPage() {
  const { routines, saveRoutine, loading } = useExerciseRoutines();

  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [selectedExercises, setSelectedExercises] = useState<RoutineExercise[]>([]);
  const [scheduledDays, setScheduledDays] = useState<number[]>([1, 3, 5]); // Mon, Wed, Fri
  const [showExerciseList, setShowExerciseList] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const totalDuration = selectedExercises.reduce((acc, e) => acc + e.durationSeconds + e.restSeconds, 0);
  const totalDurationMinutes = Math.round(totalDuration / 60);
  const weeklyMinutes = totalDurationMinutes * scheduledDays.length;

  const addExercise = (exercise: Exercise) => {
    const routineExercise: RoutineExercise = {
      exerciseId: exercise.id,
      name: exercise.name,
      type: exercise.type,
      order: selectedExercises.length,
      durationSeconds: exercise.durationSeconds,
      restSeconds: 30,
    };
    setSelectedExercises(prev => [...prev, routineExercise]);
    setShowExerciseList(false);
  };

  const removeExercise = (index: number) => {
    setSelectedExercises(prev => prev.filter((_, i) => i !== index));
  };

  const moveExercise = (index: number, direction: 'up' | 'down') => {
    const newIndex = direction === 'up' ? index - 1 : index + 1;
    if (newIndex < 0 || newIndex >= selectedExercises.length) return;

    const newExercises = [...selectedExercises];
    [newExercises[index], newExercises[newIndex]] = [newExercises[newIndex], newExercises[index]];
    setSelectedExercises(newExercises.map((e, i) => ({ ...e, order: i })));
  };

  const toggleDay = (day: number) => {
    setScheduledDays(prev =>
      prev.includes(day)
        ? prev.filter(d => d !== day)
        : [...prev, day].sort()
    );
  };

  const handleSave = async () => {
    if (!name || selectedExercises.length === 0) return;

    setIsSaving(true);
    try {
      const exerciseTypes = [...new Set(selectedExercises.map(e => e.type))] as ExerciseType[];

      await saveRoutine({
        name,
        description: description || undefined,
        exercises: selectedExercises,
        totalDurationMinutes,
        exerciseTypes,
        scheduledDays,
        isActive: true,
      });

      // Reset form
      setName('');
      setDescription('');
      setSelectedExercises([]);
      setScheduledDays([1, 3, 5]);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="space-y-6 pb-8">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Link href="/exercise">
          <Button variant="ghost" size="sm" className="rounded-full w-10 h-10 p-0">
            <ArrowLeft className="w-5 h-5" />
          </Button>
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-foreground">Routine Builder</h1>
          <p className="text-muted-foreground">Create your weekly exercise plan</p>
        </div>
      </div>

      {/* Weekly Goal Info */}
      <Card className={cn(
        'p-4',
        weeklyMinutes >= WEEKLY_EXERCISE_GOAL_MINUTES
          ? 'bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800'
          : 'bg-amber-50 dark:bg-amber-900/20 border-amber-200 dark:border-amber-800'
      )}>
        <div className="flex items-center gap-3">
          <Clock className={cn(
            'w-6 h-6',
            weeklyMinutes >= WEEKLY_EXERCISE_GOAL_MINUTES
              ? 'text-green-600 dark:text-green-400'
              : 'text-amber-600 dark:text-amber-400'
          )} />
          <div>
            <p className="font-medium">
              Weekly total: {weeklyMinutes} minutes
            </p>
            <p className="text-sm text-muted-foreground">
              {weeklyMinutes >= WEEKLY_EXERCISE_GOAL_MINUTES
                ? `Great! You're meeting the ${WEEKLY_EXERCISE_GOAL_MINUTES}-minute goal.`
                : `Add ${WEEKLY_EXERCISE_GOAL_MINUTES - weeklyMinutes} more minutes to reach your goal.`}
            </p>
          </div>
        </div>
      </Card>

      {/* Routine Details */}
      <Card className="p-6 space-y-4">
        <Input
          label="Routine Name *"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="e.g., Morning Stretch Routine"
        />

        <div className="space-y-2">
          <label className="text-sm font-medium">Description (optional)</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="What is this routine for?"
            rows={2}
            className={cn(
              'w-full px-4 py-3 rounded-xl border border-border bg-background',
              'focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent',
              'resize-none'
            )}
          />
        </div>

        {/* Schedule Days */}
        <div className="space-y-2">
          <label className="text-sm font-medium flex items-center gap-2">
            <Calendar className="w-4 h-4" />
            Schedule Days
          </label>
          <div className="flex gap-2">
            {DAYS.map((day, index) => (
              <button
                key={day}
                onClick={() => toggleDay(index)}
                className={cn(
                  'flex-1 py-3 rounded-xl border-2 transition-all font-medium',
                  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary',
                  scheduledDays.includes(index)
                    ? 'bg-primary text-primary-foreground border-primary'
                    : 'bg-muted/50 border-transparent hover:bg-muted'
                )}
              >
                {day}
              </button>
            ))}
          </div>
        </div>
      </Card>

      {/* Selected Exercises */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-semibold">Exercises</h2>
          <span className="text-sm text-muted-foreground">
            {selectedExercises.length} exercises • {totalDurationMinutes} min
          </span>
        </div>

        {selectedExercises.length === 0 ? (
          <div className="text-center py-8">
            <p className="text-muted-foreground mb-4">No exercises added yet</p>
            <Button variant="outline" onClick={() => setShowExerciseList(true)}>
              <Plus className="w-5 h-5 mr-2" />
              Add Exercise
            </Button>
          </div>
        ) : (
          <div className="space-y-3">
            {selectedExercises.map((exercise, index) => (
              <div
                key={`${exercise.exerciseId}-${index}`}
                className="flex items-center gap-3 p-3 rounded-xl bg-muted/50"
              >
                <div className="flex flex-col gap-1">
                  <button
                    onClick={() => moveExercise(index, 'up')}
                    disabled={index === 0}
                    className="p-1 rounded hover:bg-muted disabled:opacity-30"
                  >
                    <ChevronUp className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => moveExercise(index, 'down')}
                    disabled={index === selectedExercises.length - 1}
                    className="p-1 rounded hover:bg-muted disabled:opacity-30"
                  >
                    <ChevronDown className="w-4 h-4" />
                  </button>
                </div>

                <div className="flex-1">
                  <p className="font-medium">{exercise.name}</p>
                  <p className="text-sm text-muted-foreground">
                    {Math.round(exercise.durationSeconds / 60)} min
                  </p>
                </div>

                <button
                  onClick={() => removeExercise(index)}
                  className="p-2 rounded-full hover:bg-red-100 dark:hover:bg-red-900/30 text-red-600"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>
            ))}

            <Button variant="outline" onClick={() => setShowExerciseList(true)} className="w-full">
              <Plus className="w-5 h-5 mr-2" />
              Add More Exercises
            </Button>
          </div>
        )}
      </Card>

      {/* Save Button */}
      <Button
        size="lg"
        onClick={handleSave}
        disabled={!name || selectedExercises.length === 0}
        isLoading={isSaving}
        className="w-full"
      >
        <Save className="w-5 h-5 mr-2" />
        Save Routine
      </Button>

      {/* Existing Routines */}
      {routines.length > 0 && (
        <Card className="p-6">
          <h2 className="font-semibold mb-4">Your Routines</h2>
          <div className="space-y-3">
            {routines.map((routine) => (
              <div
                key={routine.id}
                className="p-4 rounded-xl bg-muted/50"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">{routine.name}</p>
                    <p className="text-sm text-muted-foreground">
                      {routine.exercises.length} exercises • {routine.totalDurationMinutes} min
                    </p>
                  </div>
                  <div className="flex gap-1">
                    {routine.scheduledDays.map(day => (
                      <span key={day} className="text-xs px-2 py-1 rounded-full bg-primary/20 text-primary">
                        {DAYS[day]}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* Exercise Selection Modal */}
      {showExerciseList && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-foreground/40 backdrop-blur-sm"
            onClick={() => setShowExerciseList(false)}
          />
          <div className="relative w-full max-w-lg max-h-[80vh] overflow-auto bg-card rounded-2xl shadow-xl">
            <div className="sticky top-0 bg-card p-4 border-b">
              <h3 className="text-lg font-semibold">Add Exercise</h3>
            </div>
            <div className="p-4 space-y-3">
              {EXERCISE_LIBRARY.filter(e => e.isActive).map((exercise) => (
                <ExerciseCard
                  key={exercise.id}
                  exercise={exercise}
                  onSelect={() => addExercise(exercise)}
                />
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
