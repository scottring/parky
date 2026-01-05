'use client';

import { useState, useEffect, useCallback } from 'react';
import { useAuth } from '@/components/providers/AuthProvider';
import {
  getUserSubcollection,
  setUserDocument,
  getUserDocument,
  orderBy,
  limit,
  getTodayDateString,
} from '@/lib/firebase/firestore';
import {
  BADGES,
  getBadgeById,
} from '@/lib/data/badges';
import {
  type GamificationStats,
  type UserBadge,
  LEVEL_THRESHOLDS,
  POINT_VALUES,
} from '@/types';

const DEFAULT_STATS: GamificationStats = {
  totalPoints: 0,
  pointsThisWeek: 0,
  pointsThisMonth: 0,
  currentStreak: 0,
  longestStreak: 0,
  lastActivityDate: '',
  level: 1,
  experiencePoints: 0,
  pointsToNextLevel: LEVEL_THRESHOLDS[1],
  exerciseStats: {
    totalSessions: 0,
    totalMinutes: 0,
    weeklyMinutesGoalMet: 0,
    favoriteExerciseType: '',
  },
  nutritionStats: {
    daysLogged: 0,
    hydrationGoalsMet: 0,
    averageMINDScore: 0,
  },
  sleepStats: {
    entriesLogged: 0,
    averageSleepHours: 0,
    hygieneStreakDays: 0,
  },
  medicationStats: {
    logsCount: 0,
    onTimePercentage: 0,
  },
  mentalHealthStats: {
    journalEntries: 0,
    moodCheckIns: 0,
    visualizationsCompleted: 0,
  },
  updatedAt: new Date(),
};

export function useGamificationStats() {
  const { user } = useAuth();
  const [stats, setStats] = useState<GamificationStats>(DEFAULT_STATS);
  const [loading, setLoading] = useState(true);

  const fetchStats = useCallback(async () => {
    if (!user) return;

    try {
      setLoading(true);
      const data = await getUserDocument<GamificationStats>(
        user.uid,
        'gamification',
        'stats'
      );

      if (data) {
        setStats(data);
      } else {
        // Create initial stats
        await setUserDocument(user.uid, 'gamification', 'stats', DEFAULT_STATS);
        setStats(DEFAULT_STATS);
      }
    } catch (err) {
      console.error('Error fetching gamification stats:', err);
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    fetchStats();
  }, [fetchStats]);

  const addPoints = async (points: number, activity: string) => {
    if (!user) return;

    const today = getTodayDateString();
    const isNewDay = stats.lastActivityDate !== today;

    // Calculate new streak
    let newStreak = stats.currentStreak;
    if (isNewDay) {
      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);
      const yesterdayStr = yesterday.toISOString().split('T')[0];

      if (stats.lastActivityDate === yesterdayStr) {
        newStreak = stats.currentStreak + 1;
      } else if (stats.lastActivityDate !== today) {
        newStreak = 1;
      }
    }

    // Calculate new level
    const newTotalPoints = stats.totalPoints + points;
    let newLevel = stats.level;
    let newXP = stats.experiencePoints + points;

    while (newLevel < LEVEL_THRESHOLDS.length && newXP >= LEVEL_THRESHOLDS[newLevel]) {
      newXP -= LEVEL_THRESHOLDS[newLevel];
      newLevel++;
    }

    const pointsToNext = newLevel < LEVEL_THRESHOLDS.length
      ? LEVEL_THRESHOLDS[newLevel] - newXP
      : 0;

    const updatedStats: GamificationStats = {
      ...stats,
      totalPoints: newTotalPoints,
      pointsThisWeek: stats.pointsThisWeek + points,
      pointsThisMonth: stats.pointsThisMonth + points,
      currentStreak: newStreak,
      longestStreak: Math.max(stats.longestStreak, newStreak),
      lastActivityDate: today,
      level: newLevel,
      experiencePoints: newXP,
      pointsToNextLevel: pointsToNext,
      updatedAt: new Date(),
    };

    await setUserDocument(user.uid, 'gamification', 'stats', updatedStats);
    setStats(updatedStats);

    return { newPoints: points, newLevel, leveledUp: newLevel > stats.level };
  };

  const updateModuleStats = async (
    module: 'exercise' | 'nutrition' | 'sleep' | 'medication' | 'mentalHealth',
    updates: Record<string, unknown>
  ) => {
    if (!user) return;

    let updatedStats: GamificationStats;

    switch (module) {
      case 'exercise':
        updatedStats = {
          ...stats,
          exerciseStats: { ...stats.exerciseStats, ...updates },
          updatedAt: new Date(),
        };
        break;
      case 'nutrition':
        updatedStats = {
          ...stats,
          nutritionStats: { ...stats.nutritionStats, ...updates },
          updatedAt: new Date(),
        };
        break;
      case 'sleep':
        updatedStats = {
          ...stats,
          sleepStats: { ...stats.sleepStats, ...updates },
          updatedAt: new Date(),
        };
        break;
      case 'medication':
        updatedStats = {
          ...stats,
          medicationStats: { ...stats.medicationStats, ...updates },
          updatedAt: new Date(),
        };
        break;
      case 'mentalHealth':
        updatedStats = {
          ...stats,
          mentalHealthStats: { ...stats.mentalHealthStats, ...updates },
          updatedAt: new Date(),
        };
        break;
    }

    await setUserDocument(user.uid, 'gamification', 'stats', updatedStats);
    setStats(updatedStats);
  };

  return { stats, loading, addPoints, updateModuleStats, refetch: fetchStats };
}

export function useUserBadges() {
  const { user } = useAuth();
  const [badges, setBadges] = useState<UserBadge[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchBadges = useCallback(async () => {
    if (!user) return;

    try {
      setLoading(true);
      const data = await getUserSubcollection<UserBadge>(
        user.uid,
        'achievements',
        [orderBy('earnedAt', 'desc')]
      );
      setBadges(data);
    } catch (err) {
      console.error('Error fetching badges:', err);
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    fetchBadges();
  }, [fetchBadges]);

  const awardBadge = async (badgeId: string): Promise<UserBadge | null> => {
    if (!user) return null;

    // Check if already earned
    if (badges.some(b => b.badgeId === badgeId)) {
      return null;
    }

    const badge = getBadgeById(badgeId);
    if (!badge) return null;

    const userBadge: UserBadge = {
      id: badgeId,
      badgeId: badge.id,
      badgeName: badge.name,
      badgeDescription: badge.description,
      badgeIcon: badge.icon,
      category: badge.category,
      earnedAt: new Date(),
      pointsAwarded: badge.pointsValue,
    };

    await setUserDocument(user.uid, 'achievements', badgeId, userBadge);
    setBadges(prev => [userBadge, ...prev]);

    return userBadge;
  };

  const hasBadge = (badgeId: string): boolean => {
    return badges.some(b => b.badgeId === badgeId);
  };

  const getBadgeProgress = (badgeId: string): { current: number; target: number } | null => {
    const userBadge = badges.find(b => b.badgeId === badgeId);
    if (userBadge?.currentProgress !== undefined && userBadge?.targetProgress !== undefined) {
      return { current: userBadge.currentProgress, target: userBadge.targetProgress };
    }
    return null;
  };

  return { badges, loading, awardBadge, hasBadge, getBadgeProgress, refetch: fetchBadges };
}

export function useStreakCalendar(days: number = 30) {
  const { user } = useAuth();
  const [calendar, setCalendar] = useState<Record<string, boolean>>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCalendar = async () => {
      if (!user) return;

      try {
        setLoading(true);
        // In a real app, this would query activity logs to build the calendar
        // For now, return empty calendar
        setCalendar({});
      } catch (err) {
        console.error('Error fetching streak calendar:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchCalendar();
  }, [user, days]);

  return { calendar, loading };
}

// Calculate level from points
export function calculateLevel(totalPoints: number): {
  level: number;
  currentXP: number;
  xpForNextLevel: number;
  progress: number;
} {
  let level = 1;
  let remainingPoints = totalPoints;

  while (level < LEVEL_THRESHOLDS.length && remainingPoints >= LEVEL_THRESHOLDS[level]) {
    remainingPoints -= LEVEL_THRESHOLDS[level];
    level++;
  }

  const xpForNextLevel = level < LEVEL_THRESHOLDS.length ? LEVEL_THRESHOLDS[level] : 0;
  const progress = xpForNextLevel > 0 ? (remainingPoints / xpForNextLevel) * 100 : 100;

  return { level, currentXP: remainingPoints, xpForNextLevel, progress };
}

// Get level title based on level number
export function getLevelTitle(level: number): string {
  const titles = [
    'Newcomer',
    'Explorer',
    'Apprentice',
    'Practitioner',
    'Dedicated',
    'Committed',
    'Expert',
    'Master',
    'Grandmaster',
    'Champion',
    'Hero',
    'Legend',
    'Mythic',
    'Immortal',
    'Transcendent',
  ];
  return titles[Math.min(level - 1, titles.length - 1)];
}
