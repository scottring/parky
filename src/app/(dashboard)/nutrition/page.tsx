'use client';

import Link from 'next/link';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { ProgressBar, CircularProgress } from '@/components/ui/ProgressBar';
import { useHydrationLog, useNutritionStats, useNutritionLogs } from '@/hooks/useNutrition';
import { cn } from '@/lib/utils';
import {
  Droplets,
  Apple,
  Plus,
  ChevronRight,
  Utensils,
  Coffee,
  Clock,
  TrendingUp,
  Leaf,
} from 'lucide-react';

export default function NutritionPage() {
  const { todayLog, addEntry, loading: hydrationLoading } = useHydrationLog();
  const { stats, loading: statsLoading } = useNutritionStats();
  const { logs, loading: logsLoading } = useNutritionLogs(7);

  const hydrationPercentage = todayLog
    ? Math.min(100, Math.round((todayLog.totalMl / todayLog.goalMl) * 100))
    : 0;

  const quickWaterAmounts = [250, 500, 750];

  const quickActions = [
    {
      href: '/nutrition/meal-log',
      label: 'Log Meal',
      description: 'Track your food intake',
      icon: Utensils,
      color: 'bg-nutrition/20 text-nutrition',
    },
    {
      href: '/nutrition/hydration',
      label: 'Hydration',
      description: 'Track water intake',
      icon: Droplets,
      color: 'bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400',
    },
    {
      href: '/nutrition/medication-timing',
      label: 'Protein Timing',
      description: 'Levodopa meal planning',
      icon: Clock,
      color: 'bg-amber-100 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400',
    },
  ];

  return (
    <div className="space-y-6 pb-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Nutrition</h1>
          <p className="text-muted-foreground">Fuel your body right</p>
        </div>
        <Link href="/nutrition/meal-log">
          <Button size="lg">
            <Plus className="w-5 h-5 mr-2" />
            Log Meal
          </Button>
        </Link>
      </div>

      {/* Hydration Widget */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
              <Droplets className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            </div>
            <div>
              <h2 className="font-semibold">Hydration</h2>
              <p className="text-sm text-muted-foreground">
                {todayLog ? `${Math.round(todayLog.totalMl / 1000 * 10) / 10}L / ${Math.round(todayLog.goalMl / 1000 * 10) / 10}L` : 'Loading...'}
              </p>
            </div>
          </div>
          <CircularProgress
            value={hydrationPercentage}
            size={70}
            strokeWidth={6}
            color={hydrationPercentage >= 100 ? 'success' : 'primary'}
          />
        </div>

        {/* Quick add buttons */}
        <div className="flex gap-2">
          {quickWaterAmounts.map((amount) => (
            <Button
              key={amount}
              variant="outline"
              size="sm"
              onClick={() => addEntry(amount, 'water')}
              disabled={hydrationLoading}
              className="flex-1"
            >
              <Droplets className="w-4 h-4 mr-1" />
              +{amount}ml
            </Button>
          ))}
        </div>

        {todayLog && todayLog.goalMet && (
          <div className="mt-4 p-3 rounded-xl bg-green-100 dark:bg-green-900/30 text-center">
            <p className="text-sm font-medium text-green-700 dark:text-green-300">
              Daily hydration goal reached!
            </p>
          </div>
        )}
      </Card>

      {/* Stats Overview */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-nutrition/20 flex items-center justify-center">
              <Apple className="w-5 h-5 text-nutrition" />
            </div>
            <div>
              <p className="text-2xl font-bold">{statsLoading ? '-' : stats.averageCalories}</p>
              <p className="text-xs text-muted-foreground">Avg Cal/Day</p>
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-purple-600 dark:text-purple-400" />
            </div>
            <div>
              <p className="text-2xl font-bold">{statsLoading ? '-' : `${stats.averageProtein}g`}</p>
              <p className="text-xs text-muted-foreground">Avg Protein</p>
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
              <Leaf className="w-5 h-5 text-green-600 dark:text-green-400" />
            </div>
            <div>
              <p className="text-2xl font-bold">{statsLoading ? '-' : stats.averageMindScore}</p>
              <p className="text-xs text-muted-foreground">MIND Score</p>
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center">
              <Utensils className="w-5 h-5 text-amber-600 dark:text-amber-400" />
            </div>
            <div>
              <p className="text-2xl font-bold">{statsLoading ? '-' : stats.totalLogs}</p>
              <p className="text-xs text-muted-foreground">Days Logged</p>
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

      {/* MIND Diet Info */}
      <Card className="p-6 bg-gradient-to-br from-nutrition/10 to-green-500/10">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-xl bg-green-100 dark:bg-green-900/30 flex items-center justify-center shrink-0">
            <Leaf className="w-6 h-6 text-green-600 dark:text-green-400" />
          </div>
          <div>
            <h3 className="font-semibold mb-2">MIND Diet for Parkinson's</h3>
            <p className="text-sm text-muted-foreground">
              The MIND diet combines Mediterranean and DASH diets, focusing on brain-healthy foods.
              Studies show it may reduce the risk of cognitive decline and help manage PD symptoms.
              Focus on leafy greens, berries, nuts, whole grains, fish, and olive oil.
            </p>
          </div>
        </div>
      </Card>

      {/* Recent Logs */}
      <Card className="p-6">
        <h2 className="text-lg font-semibold mb-4">Recent Meal Logs</h2>

        {logsLoading ? (
          <div className="space-y-3">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-16 bg-muted rounded-xl animate-pulse" />
            ))}
          </div>
        ) : logs.length === 0 ? (
          <div className="text-center py-8">
            <Utensils className="w-12 h-12 mx-auto text-muted-foreground/50 mb-3" />
            <p className="text-muted-foreground mb-4">No meals logged yet</p>
            <Link href="/nutrition/meal-log">
              <Button variant="outline">Log your first meal</Button>
            </Link>
          </div>
        ) : (
          <div className="space-y-3">
            {logs.map((log) => (
              <div
                key={log.id}
                className="flex items-center gap-4 p-4 rounded-xl bg-muted/50"
              >
                <div className="w-10 h-10 rounded-xl bg-nutrition/20 flex items-center justify-center">
                  <Apple className="w-5 h-5 text-nutrition" />
                </div>
                <div className="flex-1">
                  <p className="font-medium">
                    {new Date(log.date).toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' })}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {log.meals.length} meals • {log.totalCalories} cal
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-lg font-bold text-green-600 dark:text-green-400">
                    {log.mindScore}/15
                  </p>
                  <p className="text-xs text-muted-foreground">MIND</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>
    </div>
  );
}
