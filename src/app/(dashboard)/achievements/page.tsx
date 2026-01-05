'use client';

import { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { useGamificationStats, useUserBadges, getLevelTitle, calculateLevel } from '@/hooks/useGamification';
import { BADGES, CATEGORY_INFO, RARITY_INFO } from '@/lib/data/badges';
import { cn } from '@/lib/utils';
import type { BadgeCategory, BadgeRarity } from '@/types';
import {
  Trophy,
  Star,
  Flame,
  Target,
  ChevronRight,
  Lock,
  Check,
  TrendingUp,
  Calendar,
  Award,
  Sparkles,
} from 'lucide-react';

export default function AchievementsPage() {
  const { stats, loading: statsLoading } = useGamificationStats();
  const { badges: earnedBadges, loading: badgesLoading } = useUserBadges();
  const [selectedCategory, setSelectedCategory] = useState<BadgeCategory | 'all'>('all');

  const { level, currentXP, xpForNextLevel, progress } = calculateLevel(stats.totalPoints);
  const levelTitle = getLevelTitle(level);

  const filteredBadges = selectedCategory === 'all'
    ? BADGES.filter(b => b.isActive)
    : BADGES.filter(b => b.isActive && b.category === selectedCategory);

  const earnedBadgeIds = new Set(earnedBadges.map(b => b.badgeId));

  const categories: (BadgeCategory | 'all')[] = [
    'all',
    'exercise',
    'nutrition',
    'sleep',
    'medication',
    'mental_health',
    'streak',
    'milestone',
  ];

  return (
    <div className="space-y-6 pb-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-foreground">Achievements</h1>
        <p className="text-muted-foreground">Track your progress and earn badges</p>
      </div>

      {/* Level Card */}
      <Card className="p-6 bg-gradient-to-br from-primary/10 via-accent/10 to-secondary/10">
        <div className="flex items-center gap-6">
          <div className="relative">
            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center">
              <span className="text-4xl font-bold text-white">{level}</span>
            </div>
            <div className="absolute -bottom-1 -right-1 w-8 h-8 rounded-full bg-secondary flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
          </div>

          <div className="flex-1">
            <h2 className="text-2xl font-bold">{levelTitle}</h2>
            <p className="text-muted-foreground mb-3">Level {level}</p>

            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>{currentXP} XP</span>
                <span>{xpForNextLevel} XP needed</span>
              </div>
              <ProgressBar value={progress} size="lg" color="primary" />
            </div>
          </div>
        </div>
      </Card>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center">
              <Star className="w-5 h-5 text-primary" />
            </div>
            <div>
              <p className="text-2xl font-bold">
                {statsLoading ? '-' : stats.totalPoints.toLocaleString()}
              </p>
              <p className="text-xs text-muted-foreground">Total Points</p>
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-secondary/20 flex items-center justify-center">
              <Flame className="w-5 h-5 text-secondary" />
            </div>
            <div>
              <p className="text-2xl font-bold">
                {statsLoading ? '-' : stats.currentStreak}
              </p>
              <p className="text-xs text-muted-foreground">Day Streak</p>
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-accent/20 flex items-center justify-center">
              <Trophy className="w-5 h-5 text-accent" />
            </div>
            <div>
              <p className="text-2xl font-bold">
                {badgesLoading ? '-' : earnedBadges.length}
              </p>
              <p className="text-xs text-muted-foreground">Badges Earned</p>
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-success/20 flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-success" />
            </div>
            <div>
              <p className="text-2xl font-bold">
                {statsLoading ? '-' : stats.longestStreak}
              </p>
              <p className="text-xs text-muted-foreground">Best Streak</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Weekly/Monthly Points */}
      <div className="grid md:grid-cols-2 gap-4">
        <Card className="p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Calendar className="w-5 h-5 text-muted-foreground" />
              <span className="font-medium">This Week</span>
            </div>
            <span className="text-xl font-bold text-primary">
              +{statsLoading ? '-' : stats.pointsThisWeek} pts
            </span>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Calendar className="w-5 h-5 text-muted-foreground" />
              <span className="font-medium">This Month</span>
            </div>
            <span className="text-xl font-bold text-accent">
              +{statsLoading ? '-' : stats.pointsThisMonth} pts
            </span>
          </div>
        </Card>
      </div>

      {/* Category Filter */}
      <div className="flex gap-2 overflow-x-auto pb-2">
        {categories.map((cat) => {
          const info = cat === 'all' ? null : CATEGORY_INFO[cat];
          return (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={cn(
                'px-4 py-3 rounded-xl font-medium whitespace-nowrap transition-all flex items-center gap-2',
                'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary',
                selectedCategory === cat
                  ? 'bg-primary text-white'
                  : 'bg-muted hover:bg-muted/80'
              )}
            >
              {info && <span>{info.icon}</span>}
              {cat === 'all' ? 'All Badges' : info?.name}
            </button>
          );
        })}
      </div>

      {/* Badges Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {filteredBadges.map((badge) => {
          const isEarned = earnedBadgeIds.has(badge.id);
          const rarityInfo = RARITY_INFO[badge.rarity];
          const categoryInfo = CATEGORY_INFO[badge.category];

          return (
            <Card
              key={badge.id}
              className={cn(
                'p-4 transition-all',
                isEarned
                  ? 'ring-2 ring-success/50 bg-success/5'
                  : 'opacity-75 hover:opacity-100'
              )}
            >
              <div className="flex flex-col items-center text-center">
                <div className={cn(
                  'w-16 h-16 rounded-2xl flex items-center justify-center text-3xl mb-3 relative',
                  isEarned ? rarityInfo.bgColor : 'bg-muted'
                )}>
                  {isEarned ? (
                    badge.icon
                  ) : (
                    <Lock className="w-6 h-6 text-muted-foreground" />
                  )}
                  {isEarned && (
                    <div className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-success flex items-center justify-center">
                      <Check className="w-3 h-3 text-white" />
                    </div>
                  )}
                </div>

                <h3 className={cn(
                  'font-semibold text-sm mb-1',
                  !isEarned && 'text-muted-foreground'
                )}>
                  {badge.name}
                </h3>

                <p className="text-xs text-muted-foreground mb-2 line-clamp-2">
                  {badge.description}
                </p>

                <div className="flex items-center gap-2 text-xs">
                  <span className={cn('px-2 py-0.5 rounded-full', rarityInfo.bgColor, rarityInfo.color)}>
                    {rarityInfo.name}
                  </span>
                  <span className="text-muted-foreground">
                    {badge.pointsValue} pts
                  </span>
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Recently Earned */}
      {earnedBadges.length > 0 && (
        <Card className="p-6">
          <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <Award className="w-5 h-5" />
            Recently Earned
          </h2>

          <div className="space-y-3">
            {earnedBadges.slice(0, 5).map((badge) => {
              const rarityInfo = RARITY_INFO[BADGES.find(b => b.id === badge.badgeId)?.rarity || 'common'];

              return (
                <div
                  key={badge.id}
                  className="flex items-center gap-4 p-4 rounded-xl bg-muted/50"
                >
                  <div className={cn(
                    'w-12 h-12 rounded-xl flex items-center justify-center text-2xl',
                    rarityInfo.bgColor
                  )}>
                    {badge.badgeIcon}
                  </div>
                  <div className="flex-1">
                    <p className="font-medium">{badge.badgeName}</p>
                    <p className="text-sm text-muted-foreground">
                      {new Date(badge.earnedAt).toLocaleDateString(undefined, {
                        month: 'short',
                        day: 'numeric',
                        year: 'numeric',
                      })}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-success">+{badge.pointsAwarded}</p>
                    <p className="text-xs text-muted-foreground">points</p>
                  </div>
                </div>
              );
            })}
          </div>
        </Card>
      )}

      {/* Tips */}
      <Card className="p-6 bg-gradient-to-br from-accent/10 to-secondary/10">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-xl bg-accent/20 flex items-center justify-center shrink-0">
            <Target className="w-6 h-6 text-accent" />
          </div>
          <div>
            <h3 className="font-semibold mb-2">Keep Up the Great Work!</h3>
            <p className="text-sm text-muted-foreground">
              Every action you take in the app earns you points and brings you closer to new badges.
              Maintain your streak by using the app daily, and try to use all modules for bonus points!
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
}
