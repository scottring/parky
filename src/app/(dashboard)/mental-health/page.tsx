'use client';

import Link from 'next/link';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { MoodDisplay } from '@/components/molecules/MoodSelector';
import { useMoodEntries, useMoodStats, scoreToMood } from '@/hooks/useMentalHealth';
import { cn } from '@/lib/utils';
import {
  Plus,
  ChevronRight,
  Smile,
  BookOpen,
  Eye,
  TrendingUp,
  TrendingDown,
  Minus,
  Calendar,
  Heart,
  Brain,
} from 'lucide-react';

export default function MentalHealthPage() {
  const { entries, loading: entriesLoading } = useMoodEntries(7);
  const { stats, loading: statsLoading } = useMoodStats();

  const quickActions = [
    {
      href: '/mental-health/mood',
      label: 'Mood Check-in',
      description: 'Track how you feel',
      icon: Smile,
      color: 'bg-mental/20 text-mental',
    },
    {
      href: '/mental-health/journal',
      label: 'Journal',
      description: 'Write your thoughts',
      icon: BookOpen,
      color: 'bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400',
    },
    {
      href: '/mental-health/visualizations',
      label: 'Guided Visualizations',
      description: 'Relaxation exercises',
      icon: Eye,
      color: 'bg-cyan-100 dark:bg-cyan-900/30 text-cyan-600 dark:text-cyan-400',
    },
  ];

  const getTrendIcon = () => {
    if (stats.moodTrend === 'improving') return <TrendingUp className="w-4 h-4 text-success" />;
    if (stats.moodTrend === 'declining') return <TrendingDown className="w-4 h-4 text-error" />;
    return <Minus className="w-4 h-4 text-muted-foreground" />;
  };

  const getTrendLabel = () => {
    if (stats.moodTrend === 'improving') return 'Improving';
    if (stats.moodTrend === 'declining') return 'Declining';
    return 'Stable';
  };

  const latestEntry = entries[0];

  return (
    <div className="space-y-6 pb-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Mental Health</h1>
          <p className="text-muted-foreground">Track your emotional wellbeing</p>
        </div>
        <Link href="/mental-health/mood">
          <Button size="lg">
            <Plus className="w-5 h-5 mr-2" />
            Check In
          </Button>
        </Link>
      </div>

      {/* Current Mood */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-semibold">Today's Mood</h2>
          {stats.streakDays > 0 && (
            <div className="flex items-center gap-1 text-sm text-muted-foreground">
              <Calendar className="w-4 h-4" />
              <span>{stats.streakDays} day streak</span>
            </div>
          )}
        </div>

        {entriesLoading ? (
          <div className="h-24 bg-muted rounded-xl animate-pulse" />
        ) : latestEntry ? (
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <MoodDisplay mood={latestEntry.mood} size="lg" showLabel />
              <div className="text-sm text-muted-foreground">
                {new Date(latestEntry.timestamp).toLocaleTimeString([], {
                  hour: '2-digit',
                  minute: '2-digit',
                })}
              </div>
            </div>
            <div className="flex items-center gap-2">
              {getTrendIcon()}
              <span className="text-sm">{getTrendLabel()}</span>
            </div>
          </div>
        ) : (
          <div className="text-center py-8">
            <Smile className="w-12 h-12 mx-auto text-muted-foreground/50 mb-3" />
            <p className="text-muted-foreground mb-4">No mood logged today</p>
            <Link href="/mental-health/mood">
              <Button variant="outline">Log Your Mood</Button>
            </Link>
          </div>
        )}
      </Card>

      {/* Stats Overview */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-mental/20 flex items-center justify-center">
              <Smile className="w-5 h-5 text-mental" />
            </div>
            <div>
              <p className="text-2xl font-bold">
                {statsLoading ? '-' : stats.averageMood.toFixed(1)}
              </p>
              <p className="text-xs text-muted-foreground">Avg Mood</p>
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center">
              <Brain className="w-5 h-5 text-amber-600 dark:text-amber-400" />
            </div>
            <div>
              <p className="text-2xl font-bold">
                {statsLoading ? '-' : stats.averageAnxiety.toFixed(1)}
              </p>
              <p className="text-xs text-muted-foreground">Avg Anxiety</p>
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
              <Heart className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            </div>
            <div>
              <p className="text-2xl font-bold">
                {statsLoading ? '-' : stats.averageDepression.toFixed(1)}
              </p>
              <p className="text-xs text-muted-foreground">Avg Depression</p>
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gray-100 dark:bg-gray-800 flex items-center justify-center">
              <Calendar className="w-5 h-5 text-gray-600 dark:text-gray-400" />
            </div>
            <div>
              <p className="text-2xl font-bold">
                {statsLoading ? '-' : stats.totalEntries}
              </p>
              <p className="text-xs text-muted-foreground">Entries</p>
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

      {/* Recent Mood Entries */}
      <Card className="p-6">
        <h2 className="text-lg font-semibold mb-4">Recent Mood Entries</h2>

        {entriesLoading ? (
          <div className="space-y-3">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-16 bg-muted rounded-xl animate-pulse" />
            ))}
          </div>
        ) : entries.length === 0 ? (
          <div className="text-center py-8">
            <Smile className="w-12 h-12 mx-auto text-muted-foreground/50 mb-3" />
            <p className="text-muted-foreground mb-4">No mood entries yet</p>
            <Link href="/mental-health/mood">
              <Button variant="outline">Start Tracking</Button>
            </Link>
          </div>
        ) : (
          <div className="space-y-3">
            {entries.slice(0, 5).map((entry) => (
              <div
                key={entry.id}
                className="flex items-center gap-4 p-4 rounded-xl bg-muted/50"
              >
                <MoodDisplay mood={entry.mood} size="md" />
                <div className="flex-1">
                  <p className="font-medium">
                    {new Date(entry.timestamp).toLocaleDateString(undefined, {
                      weekday: 'short',
                      month: 'short',
                      day: 'numeric',
                    })}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {entry.emotions.slice(0, 3).join(', ')}
                    {entry.emotions.length > 3 && ` +${entry.emotions.length - 3} more`}
                  </p>
                </div>
                <div className="text-right text-sm">
                  <p className="text-muted-foreground">
                    {new Date(entry.timestamp).toLocaleTimeString([], {
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>

      {/* Tips Card */}
      <Card className="p-6 bg-gradient-to-br from-mental/10 to-purple-500/10">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-xl bg-mental/20 flex items-center justify-center shrink-0">
            <Heart className="w-6 h-6 text-mental" />
          </div>
          <div>
            <h3 className="font-semibold mb-2">Mental Health & Parkinson's</h3>
            <p className="text-sm text-muted-foreground">
              Depression and anxiety are common in Parkinson's - you're not alone.
              Regular mood tracking helps identify patterns and can improve conversations
              with your healthcare team. Small daily practices like journaling and
              visualization can make a significant difference in your wellbeing.
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
}
