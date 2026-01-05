'use client';

import Link from 'next/link';
import { cn } from '@/lib/utils';
import { useAuth } from '@/components/providers/AuthProvider';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { CircularProgress } from '@/components/ui/ProgressBar';
import {
  Dumbbell,
  Apple,
  Moon,
  Pill,
  Brain,
  Trophy,
  ChevronRight,
  Flame,
  Target,
  Zap,
} from 'lucide-react';

// Module configurations
const modules = [
  {
    id: 'exercise',
    title: 'Exercise',
    description: 'Track workouts & reach your 150 min/week goal',
    icon: Dumbbell,
    href: '/exercise',
    color: 'text-exercise',
    bgColor: 'bg-exercise/10',
    gradientClass: 'module-card-exercise',
    quickAction: 'Start workout',
    stat: { value: 75, label: 'min this week' },
  },
  {
    id: 'nutrition',
    title: 'Nutrition',
    description: 'Log meals & track your MIND diet score',
    icon: Apple,
    href: '/nutrition',
    color: 'text-nutrition',
    bgColor: 'bg-nutrition/10',
    gradientClass: 'module-card-nutrition',
    quickAction: 'Log meal',
    stat: { value: 6, label: 'glasses today' },
  },
  {
    id: 'sleep',
    title: 'Sleep',
    description: 'Track sleep quality & hygiene habits',
    icon: Moon,
    href: '/sleep',
    color: 'text-sleep',
    bgColor: 'bg-sleep/10',
    gradientClass: 'module-card-sleep',
    quickAction: 'Log sleep',
    stat: { value: 7.5, label: 'hrs last night' },
  },
  {
    id: 'medications',
    title: 'Medications',
    description: 'Track meds, symptoms & on/off states',
    icon: Pill,
    href: '/medications',
    color: 'text-medication',
    bgColor: 'bg-medication/10',
    gradientClass: 'module-card-medication',
    quickAction: 'Log state',
    stat: { value: 3, label: 'doses today' },
  },
  {
    id: 'mental-health',
    title: 'Mental Health',
    description: 'Mood tracking, journaling & visualizations',
    icon: Brain,
    href: '/mental-health',
    color: 'text-mental',
    bgColor: 'bg-mental/10',
    gradientClass: 'module-card-mental',
    quickAction: 'Check in',
    stat: { value: '😊', label: 'feeling good' },
  },
  {
    id: 'achievements',
    title: 'Achievements',
    description: 'Your badges, streaks & progress',
    icon: Trophy,
    href: '/achievements',
    color: 'text-achievements',
    bgColor: 'bg-achievements/10',
    gradientClass: 'module-card-achievements',
    quickAction: 'View all',
    stat: { value: 12, label: 'badges earned' },
  },
];

export default function DashboardPage() {
  const { userProfile } = useAuth();
  const greeting = getGreeting();

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      {/* Welcome Header */}
      <header className="animate-fade-in">
        <h1 className="text-2xl lg:text-3xl font-bold text-foreground mb-1">
          {greeting}, {userProfile?.displayName?.split(' ')[0] || 'there'}
        </h1>
        <p className="text-muted-foreground text-lg">
          Let&apos;s make today a great day for your wellness.
        </p>
      </header>

      {/* Quick Stats Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 animate-fade-in-up">
        <Card className="p-5 flex items-center gap-4">
          <div className="w-12 h-12 bg-success/15 rounded-xl flex items-center justify-center">
            <Flame className="h-6 w-6 text-success" />
          </div>
          <div>
            <p className="text-2xl font-bold text-foreground">
              {userProfile?.currentStreak || 0}
            </p>
            <p className="text-sm text-muted-foreground">Day streak</p>
          </div>
        </Card>

        <Card className="p-5 flex items-center gap-4">
          <div className="w-12 h-12 bg-primary/15 rounded-xl flex items-center justify-center">
            <Target className="h-6 w-6 text-primary" />
          </div>
          <div>
            <p className="text-2xl font-bold text-foreground">75/150</p>
            <p className="text-sm text-muted-foreground">Weekly mins</p>
          </div>
        </Card>

        <Card className="p-5 flex items-center gap-4">
          <div className="w-12 h-12 bg-secondary/15 rounded-xl flex items-center justify-center">
            <Zap className="h-6 w-6 text-secondary" />
          </div>
          <div>
            <p className="text-2xl font-bold text-foreground">
              {userProfile?.totalPoints || 0}
            </p>
            <p className="text-sm text-muted-foreground">Total points</p>
          </div>
        </Card>

        <Card className="p-5 flex items-center gap-4">
          <div className="w-12 h-12 bg-accent/15 rounded-xl flex items-center justify-center">
            <Trophy className="h-6 w-6 text-accent" />
          </div>
          <div>
            <p className="text-2xl font-bold text-foreground">
              Level {userProfile?.level || 1}
            </p>
            <p className="text-sm text-muted-foreground">
              {userProfile?.badgeCount || 0} badges
            </p>
          </div>
        </Card>
      </div>

      {/* Module Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {modules.map((module, index) => {
          const Icon = module.icon;

          return (
            <Link
              key={module.id}
              href={module.href}
              className={cn(
                'group block animate-fade-in-up',
                `stagger-${index + 1}`
              )}
              style={{ animationFillMode: 'backwards' }}
            >
              <Card
                variant="interactive"
                padding="none"
                className={cn(
                  'overflow-hidden h-full',
                  module.gradientClass
                )}
              >
                <div className="p-6 lg:p-8">
                  {/* Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div
                      className={cn(
                        'w-14 h-14 rounded-2xl flex items-center justify-center',
                        module.bgColor
                      )}
                    >
                      <Icon className={cn('h-7 w-7', module.color)} />
                    </div>

                    {/* Stat badge */}
                    <div className="text-right">
                      <p className={cn('text-xl font-bold', module.color)}>
                        {module.stat.value}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {module.stat.label}
                      </p>
                    </div>
                  </div>

                  {/* Content */}
                  <h2 className="text-xl font-bold text-foreground mb-2">
                    {module.title}
                  </h2>
                  <p className="text-muted-foreground text-sm mb-6">
                    {module.description}
                  </p>

                  {/* Quick Action */}
                  <div className="flex items-center justify-between">
                    <span
                      className={cn(
                        'text-sm font-semibold',
                        module.color,
                        'group-hover:underline underline-offset-2'
                      )}
                    >
                      {module.quickAction}
                    </span>
                    <ChevronRight
                      className={cn(
                        'h-5 w-5 transition-transform duration-200',
                        'text-muted-foreground group-hover:text-foreground',
                        'group-hover:translate-x-1'
                      )}
                    />
                  </div>
                </div>
              </Card>
            </Link>
          );
        })}
      </div>

      {/* Weekly Progress Section */}
      <Card className="p-6 lg:p-8 animate-fade-in-up">
        <div className="flex flex-col lg:flex-row lg:items-center gap-6">
          <div className="flex-1">
            <h2 className="text-xl font-bold text-foreground mb-2">
              Weekly Exercise Goal
            </h2>
            <p className="text-muted-foreground mb-4">
              You&apos;re doing great! Keep moving to reach your 150 minute goal.
            </p>
            <Button variant="primary" size="md" rightIcon={<ChevronRight className="h-5 w-5" />}>
              Start a workout
            </Button>
          </div>

          <div className="flex justify-center lg:justify-end">
            <CircularProgress
              value={75}
              max={150}
              size={140}
              strokeWidth={12}
              color="success"
              label="minutes"
            />
          </div>
        </div>
      </Card>

      {/* Tips Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 animate-fade-in-up">
        <Card className="p-6 border-l-4 border-l-primary">
          <h3 className="font-semibold text-foreground mb-2">
            💡 Tip of the day
          </h3>
          <p className="text-muted-foreground text-sm">
            Try to take your Levodopa 30-60 minutes before meals with protein
            for better absorption.
          </p>
        </Card>

        <Card className="p-6 border-l-4 border-l-accent">
          <h3 className="font-semibold text-foreground mb-2">
            🧘 Daily reminder
          </h3>
          <p className="text-muted-foreground text-sm">
            A 10-minute stretching routine can help reduce rigidity and improve
            flexibility.
          </p>
        </Card>
      </div>
    </div>
  );
}

function getGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 17) return 'Good afternoon';
  return 'Good evening';
}
