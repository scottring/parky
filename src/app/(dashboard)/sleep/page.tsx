'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { useSleepEntries, useSleepStats, formatSleepDuration } from '@/hooks/useSleep';
import { cn } from '@/lib/utils';
import {
  Moon,
  Sun,
  Clock,
  TrendingUp,
  Calendar,
  ChevronRight,
  Sparkles,
  AlarmClock,
  Clipboard,
  Flame,
} from 'lucide-react';

export default function SleepPage() {
  const { entries, loading: entriesLoading } = useSleepEntries(7);
  const { stats, loading: statsLoading } = useSleepStats();

  const quickActions = [
    {
      href: '/sleep/diary',
      label: 'Sleep Diary',
      description: 'Log last night\'s sleep',
      icon: Moon,
      color: 'bg-sleep/20 text-sleep',
    },
    {
      href: '/sleep/hygiene',
      label: 'Sleep Hygiene',
      description: 'Track your habits',
      icon: Clipboard,
      color: 'bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400',
    },
    {
      href: '/sleep/nap-timer',
      label: 'NASA Nap',
      description: '40-minute power nap',
      icon: AlarmClock,
      color: 'bg-amber-100 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400',
    },
  ];

  const getQualityEmoji = (quality: number) => {
    if (quality <= 1) return '😴';
    if (quality <= 2) return '😔';
    if (quality <= 3) return '😐';
    if (quality <= 4) return '🙂';
    return '😊';
  };

  return (
    <div className="space-y-6 pb-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Sleep</h1>
          <p className="text-muted-foreground">Track and improve your rest</p>
        </div>
        <Link href="/sleep/diary">
          <Button size="lg">
            <Moon className="w-5 h-5 mr-2" />
            Log Sleep
          </Button>
        </Link>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-sleep/20 flex items-center justify-center">
              <Clock className="w-5 h-5 text-sleep" />
            </div>
            <div>
              <p className="text-2xl font-bold">{statsLoading ? '-' : stats.averageSleepHours}</p>
              <p className="text-xs text-muted-foreground">Avg Hours</p>
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center text-xl">
              {statsLoading ? '-' : getQualityEmoji(stats.averageSleepQuality)}
            </div>
            <div>
              <p className="text-2xl font-bold">{statsLoading ? '-' : stats.averageSleepQuality}</p>
              <p className="text-xs text-muted-foreground">Avg Quality</p>
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-green-600 dark:text-green-400" />
            </div>
            <div>
              <p className="text-2xl font-bold">{statsLoading ? '-' : `${stats.averageHygieneScore}%`}</p>
              <p className="text-xs text-muted-foreground">Hygiene Score</p>
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center">
              <Flame className="w-5 h-5 text-amber-600 dark:text-amber-400" />
            </div>
            <div>
              <p className="text-2xl font-bold">{statsLoading ? '-' : stats.streakDays}</p>
              <p className="text-xs text-muted-foreground">Day Streak</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Quick Actions */}
      <div className="grid md:grid-cols-3 gap-4">
        {quickActions.map((action) => (
          <Link key={action.href} href={action.href}>
            <Card className="p-4 hover:shadow-lg transition-shadow cursor-pointer h-full">
              <div className="flex items-center gap-4">
                <div className={cn('w-12 h-12 rounded-xl flex items-center justify-center', action.color)}>
                  <action.icon className="w-6 h-6" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold">{action.label}</h3>
                  <p className="text-sm text-muted-foreground">{action.description}</p>
                </div>
                <ChevronRight className="w-5 h-5 text-muted-foreground" />
              </div>
            </Card>
          </Link>
        ))}
      </div>

      {/* Recent Sleep Entries */}
      <Card className="p-6">
        <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
          <Calendar className="w-5 h-5" />
          This Week
        </h2>

        {entriesLoading ? (
          <div className="space-y-3">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="h-16 bg-muted rounded-xl animate-pulse" />
            ))}
          </div>
        ) : entries.length === 0 ? (
          <div className="text-center py-8">
            <Moon className="w-12 h-12 mx-auto text-muted-foreground/50 mb-3" />
            <p className="text-muted-foreground mb-4">No sleep entries yet</p>
            <Link href="/sleep/diary">
              <Button variant="outline">Log your first night</Button>
            </Link>
          </div>
        ) : (
          <div className="space-y-3">
            {entries.map((entry) => {
              const sleepHours = Math.round((entry.totalSleepMinutes / 60) * 10) / 10;
              const bedTime = new Date(entry.bedtime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
              const wakeTime = new Date(entry.wakeTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

              return (
                <div
                  key={entry.id}
                  className="flex items-center gap-4 p-4 rounded-xl bg-muted/50"
                >
                  <div className={cn(
                    'w-10 h-10 rounded-xl flex items-center justify-center text-xl',
                    entry.sleepQuality >= 4
                      ? 'bg-green-100 dark:bg-green-900/30'
                      : entry.sleepQuality >= 3
                        ? 'bg-amber-100 dark:bg-amber-900/30'
                        : 'bg-red-100 dark:bg-red-900/30'
                  )}>
                    {getQualityEmoji(entry.sleepQuality)}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="font-medium">
                        {new Date(entry.date).toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' })}
                      </p>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {bedTime} → {wakeTime}
                    </p>
                  </div>

                  <div className="text-right">
                    <p className="text-lg font-bold">{sleepHours}h</p>
                    <p className="text-xs text-muted-foreground">
                      {entry.awakenings.length} wakes
                    </p>
                  </div>

                  <div className="w-16">
                    <ProgressBar
                      value={entry.hygieneScore}
                      max={100}
                      size="sm"
                      color={entry.hygieneScore >= 70 ? 'success' : entry.hygieneScore >= 50 ? 'warning' : 'error'}
                    />
                    <p className="text-xs text-muted-foreground text-center mt-1">
                      {entry.hygieneScore}%
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </Card>

      {/* Sleep Tips */}
      <Card className="p-6 bg-gradient-to-br from-sleep/10 to-purple-500/10">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-xl bg-sleep/20 flex items-center justify-center shrink-0">
            <Sparkles className="w-6 h-6 text-sleep" />
          </div>
          <div>
            <h3 className="font-semibold mb-2">Sleep Tip for Parkinson's</h3>
            <p className="text-sm text-muted-foreground">
              Light therapy in the morning can help regulate your circadian rhythm and improve sleep quality.
              Aim for 30 minutes of bright light exposure within 1 hour of waking.
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
}
