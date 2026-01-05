'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { ExerciseCard } from '@/components/molecules/ExerciseCard';
import { useWeeklyStats, useTodayExercise } from '@/hooks/useExercise';
import { EXERCISE_LIBRARY, WEEKLY_EXERCISE_GOAL_MINUTES } from '@/lib/data/exercises';
import { cn } from '@/lib/utils';
import {
  Dumbbell,
  Play,
  Calendar,
  TrendingUp,
  Clock,
  Target,
  ChevronRight,
  Flame,
  Heart,
  Scale,
  Move,
} from 'lucide-react';

const exerciseTypes = [
  { id: 'aerobic', label: 'Aerobic', icon: Flame, color: 'bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400' },
  { id: 'strength', label: 'Strength', icon: Dumbbell, color: 'bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400' },
  { id: 'balance', label: 'Balance', icon: Scale, color: 'bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400' },
  { id: 'flexibility', label: 'Flexibility', icon: Move, color: 'bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400' },
];

export default function ExercisePage() {
  const { stats, loading: statsLoading } = useWeeklyStats();
  const { todayMinutes, todaySessions, loading: todayLoading } = useTodayExercise();
  const [selectedType, setSelectedType] = useState<string | null>(null);

  const filteredExercises = selectedType
    ? EXERCISE_LIBRARY.filter(e => e.type === selectedType)
    : EXERCISE_LIBRARY.slice(0, 6);

  return (
    <div className="space-y-6 pb-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Exercise</h1>
          <p className="text-muted-foreground">Stay active, stay strong</p>
        </div>
        <Link href="/exercise/session">
          <Button size="lg">
            <Play className="w-5 h-5 mr-2" />
            Start Workout
          </Button>
        </Link>
      </div>

      {/* Weekly Progress */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-exercise/20 flex items-center justify-center">
              <Target className="w-6 h-6 text-exercise" />
            </div>
            <div>
              <h2 className="font-semibold">Weekly Goal</h2>
              <p className="text-sm text-muted-foreground">
                {WEEKLY_EXERCISE_GOAL_MINUTES} minutes recommended
              </p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-2xl font-bold text-exercise">
              {statsLoading ? '-' : stats.totalMinutes}
            </p>
            <p className="text-sm text-muted-foreground">
              / {WEEKLY_EXERCISE_GOAL_MINUTES} min
            </p>
          </div>
        </div>

        <ProgressBar
          value={stats.percentComplete}
          max={100}
          color="exercise"
          showLabel
          size="lg"
        />

        {/* Exercise type breakdown */}
        <div className="grid grid-cols-4 gap-3 mt-4">
          {exerciseTypes.map((type) => (
            <div key={type.id} className="text-center p-3 rounded-xl bg-muted/50">
              <type.icon className={cn('w-5 h-5 mx-auto mb-1', type.color.split(' ')[1])} />
              <p className="text-lg font-bold">{stats.byType[type.id as keyof typeof stats.byType] || 0}</p>
              <p className="text-xs text-muted-foreground">min</p>
            </div>
          ))}
        </div>
      </Card>

      {/* Today's Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
              <Clock className="w-5 h-5 text-green-600 dark:text-green-400" />
            </div>
            <div>
              <p className="text-2xl font-bold">{todayLoading ? '-' : todayMinutes}</p>
              <p className="text-xs text-muted-foreground">Minutes Today</p>
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
              <Dumbbell className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            </div>
            <div>
              <p className="text-2xl font-bold">{todayLoading ? '-' : todaySessions.length}</p>
              <p className="text-xs text-muted-foreground">Sessions Today</p>
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-purple-600 dark:text-purple-400" />
            </div>
            <div>
              <p className="text-2xl font-bold">{statsLoading ? '-' : stats.sessionCount}</p>
              <p className="text-xs text-muted-foreground">This Week</p>
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center">
              <Heart className="w-5 h-5 text-amber-600 dark:text-amber-400" />
            </div>
            <div>
              <p className="text-2xl font-bold">{stats.percentComplete}%</p>
              <p className="text-xs text-muted-foreground">Goal Progress</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Quick Actions */}
      <div className="grid md:grid-cols-2 gap-4">
        <Link href="/exercise/session">
          <Card className="p-4 hover:shadow-lg transition-shadow cursor-pointer">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-exercise/20 flex items-center justify-center">
                <Play className="w-6 h-6 text-exercise" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold">Quick Workout</h3>
                <p className="text-sm text-muted-foreground">Start a guided session</p>
              </div>
              <ChevronRight className="w-5 h-5 text-muted-foreground" />
            </div>
          </Card>
        </Link>

        <Link href="/exercise/routine-builder">
          <Card className="p-4 hover:shadow-lg transition-shadow cursor-pointer">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center">
                <Calendar className="w-6 h-6 text-purple-600 dark:text-purple-400" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold">Routine Builder</h3>
                <p className="text-sm text-muted-foreground">Create your weekly plan</p>
              </div>
              <ChevronRight className="w-5 h-5 text-muted-foreground" />
            </div>
          </Card>
        </Link>
      </div>

      {/* Exercise Type Filter */}
      <div className="flex gap-2 overflow-x-auto pb-2">
        <button
          onClick={() => setSelectedType(null)}
          className={cn(
            'px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all',
            'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary',
            selectedType === null
              ? 'bg-primary text-primary-foreground'
              : 'bg-muted text-muted-foreground hover:bg-muted/80'
          )}
        >
          All Types
        </button>
        {exerciseTypes.map((type) => (
          <button
            key={type.id}
            onClick={() => setSelectedType(type.id)}
            className={cn(
              'px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary',
              'flex items-center gap-2',
              selectedType === type.id
                ? type.color
                : 'bg-muted text-muted-foreground hover:bg-muted/80'
            )}
          >
            <type.icon className="w-4 h-4" />
            {type.label}
          </button>
        ))}
      </div>

      {/* Exercise Library */}
      <div>
        <h2 className="text-lg font-semibold mb-4">
          {selectedType ? `${selectedType.charAt(0).toUpperCase() + selectedType.slice(1)} Exercises` : 'Recommended Exercises'}
        </h2>
        <div className="space-y-3">
          {filteredExercises.map((exercise) => (
            <ExerciseCard
              key={exercise.id}
              exercise={exercise}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
