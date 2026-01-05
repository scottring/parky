'use client';

import Link from 'next/link';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { useSleepEntries, useSleepStats } from '@/hooks/useSleep';
import { SLEEP_HYGIENE_TIPS } from '@/types';
import { cn } from '@/lib/utils';
import type { SleepHygieneChecklist } from '@/types';
import {
  ArrowLeft,
  Sparkles,
  Check,
  X,
  TrendingUp,
  Calendar,
} from 'lucide-react';

const hygieneIcons: Record<keyof SleepHygieneChecklist, string> = {
  noScreens1HourBefore: '📱',
  noCaffeine6HoursBefore: '☕',
  consistentBedtime: '🕐',
  darkRoom: '🌙',
  coolTemperature: '❄️',
  noAlcohol: '🍷',
  relaxationRoutine: '🧘',
};

export default function SleepHygienePage() {
  const { entries, loading: entriesLoading } = useSleepEntries(14);
  const { stats, loading: statsLoading } = useSleepStats();

  // Calculate which habits are most/least followed
  const habitStats: Record<keyof SleepHygieneChecklist, { followed: number; total: number }> = {
    noScreens1HourBefore: { followed: 0, total: 0 },
    noCaffeine6HoursBefore: { followed: 0, total: 0 },
    consistentBedtime: { followed: 0, total: 0 },
    darkRoom: { followed: 0, total: 0 },
    coolTemperature: { followed: 0, total: 0 },
    noAlcohol: { followed: 0, total: 0 },
    relaxationRoutine: { followed: 0, total: 0 },
  };

  entries.forEach(entry => {
    (Object.keys(entry.hygieneChecklist) as Array<keyof SleepHygieneChecklist>).forEach(key => {
      habitStats[key].total++;
      if (entry.hygieneChecklist[key]) {
        habitStats[key].followed++;
      }
    });
  });

  const sortedHabits = (Object.keys(habitStats) as Array<keyof SleepHygieneChecklist>)
    .map(key => ({
      key,
      percentage: habitStats[key].total > 0
        ? Math.round((habitStats[key].followed / habitStats[key].total) * 100)
        : 0,
      ...habitStats[key],
    }))
    .sort((a, b) => b.percentage - a.percentage);

  return (
    <div className="space-y-6 pb-8">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Link href="/sleep">
          <Button variant="ghost" size="sm" className="rounded-full w-10 h-10 p-0">
            <ArrowLeft className="w-5 h-5" />
          </Button>
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-foreground">Sleep Hygiene</h1>
          <p className="text-muted-foreground">Track your healthy sleep habits</p>
        </div>
      </div>

      {/* Overall Score */}
      <Card className="p-6">
        <div className="flex items-center gap-4 mb-4">
          <div className="w-14 h-14 rounded-xl bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
            <Sparkles className="w-7 h-7 text-green-600 dark:text-green-400" />
          </div>
          <div className="flex-1">
            <h2 className="font-semibold">Average Hygiene Score</h2>
            <p className="text-sm text-muted-foreground">Last 30 days</p>
          </div>
          <div className="text-right">
            <p className="text-3xl font-bold text-green-600 dark:text-green-400">
              {statsLoading ? '-' : `${stats.averageHygieneScore}%`}
            </p>
          </div>
        </div>

        <ProgressBar
          value={stats.averageHygieneScore}
          max={100}
          size="lg"
          color={stats.averageHygieneScore >= 70 ? 'success' : stats.averageHygieneScore >= 50 ? 'warning' : 'error'}
        />
      </Card>

      {/* Habit Breakdown */}
      <Card className="p-6">
        <h2 className="font-semibold mb-4 flex items-center gap-2">
          <TrendingUp className="w-5 h-5" />
          Habit Performance
        </h2>

        {entriesLoading ? (
          <div className="space-y-3">
            {[1, 2, 3, 4, 5, 6, 7].map((i) => (
              <div key={i} className="h-16 bg-muted rounded-xl animate-pulse" />
            ))}
          </div>
        ) : entries.length === 0 ? (
          <p className="text-center text-muted-foreground py-8">
            Log your first sleep entry to see habit tracking
          </p>
        ) : (
          <div className="space-y-4">
            {sortedHabits.map((habit) => (
              <div key={habit.key} className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="text-xl">{hygieneIcons[habit.key]}</span>
                    <span className="text-sm font-medium">{SLEEP_HYGIENE_TIPS[habit.key]}</span>
                  </div>
                  <span className={cn(
                    'text-sm font-bold',
                    habit.percentage >= 70 ? 'text-green-600 dark:text-green-400' :
                    habit.percentage >= 50 ? 'text-amber-600 dark:text-amber-400' :
                    'text-red-600 dark:text-red-400'
                  )}>
                    {habit.percentage}%
                  </span>
                </div>
                <ProgressBar
                  value={habit.percentage}
                  max={100}
                  size="sm"
                  color={habit.percentage >= 70 ? 'success' : habit.percentage >= 50 ? 'warning' : 'error'}
                />
              </div>
            ))}
          </div>
        )}
      </Card>

      {/* Recent History */}
      <Card className="p-6">
        <h2 className="font-semibold mb-4 flex items-center gap-2">
          <Calendar className="w-5 h-5" />
          Recent Check-Ins
        </h2>

        {entries.length === 0 ? (
          <p className="text-center text-muted-foreground py-4">
            No entries yet
          </p>
        ) : (
          <div className="space-y-3">
            {entries.slice(0, 7).map((entry) => (
              <div
                key={entry.id}
                className="flex items-center gap-4 p-3 rounded-xl bg-muted/50"
              >
                <div className="flex-1">
                  <p className="font-medium">
                    {new Date(entry.date).toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' })}
                  </p>
                </div>

                <div className="flex gap-1">
                  {(Object.keys(entry.hygieneChecklist) as Array<keyof SleepHygieneChecklist>).map((key) => (
                    <div
                      key={key}
                      className={cn(
                        'w-6 h-6 rounded-full flex items-center justify-center text-xs',
                        entry.hygieneChecklist[key]
                          ? 'bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400'
                          : 'bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400'
                      )}
                      title={SLEEP_HYGIENE_TIPS[key]}
                    >
                      {entry.hygieneChecklist[key] ? (
                        <Check className="w-3 h-3" />
                      ) : (
                        <X className="w-3 h-3" />
                      )}
                    </div>
                  ))}
                </div>

                <div className={cn(
                  'px-2 py-1 rounded-full text-xs font-medium',
                  entry.hygieneScore >= 70 ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300' :
                  entry.hygieneScore >= 50 ? 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300' :
                  'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300'
                )}>
                  {entry.hygieneScore}%
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>

      {/* Tips */}
      <Card className="p-6 bg-gradient-to-br from-sleep/10 to-purple-500/10">
        <h3 className="font-semibold mb-3">Why Sleep Hygiene Matters for PD</h3>
        <p className="text-sm text-muted-foreground">
          Good sleep hygiene is especially important for people with Parkinson's disease.
          Quality sleep can help manage symptoms, improve cognitive function, and enhance
          overall well-being. Many PD medications can affect sleep, making these habits
          even more crucial.
        </p>
      </Card>
    </div>
  );
}
