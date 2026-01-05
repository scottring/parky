'use client';

import { useState, useEffect, useCallback } from 'react';
import { useAuth } from '@/components/providers/AuthProvider';
import {
  getUserSubcollection,
  setUserDocument,
  orderBy,
  limit,
} from '@/lib/firebase/firestore';
import type { MoodEntry, JournalEntry, MoodLevel } from '@/types';

export function useMoodEntries(limitCount: number = 30) {
  const { user } = useAuth();
  const [entries, setEntries] = useState<MoodEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const fetchEntries = useCallback(async () => {
    if (!user) return;

    try {
      setLoading(true);
      const data = await getUserSubcollection<MoodEntry>(
        user.uid,
        'moodEntries',
        [orderBy('timestamp', 'desc'), limit(limitCount)]
      );
      setEntries(data);
    } catch (err) {
      setError(err as Error);
    } finally {
      setLoading(false);
    }
  }, [user, limitCount]);

  useEffect(() => {
    fetchEntries();
  }, [fetchEntries]);

  const saveMoodEntry = async (entry: Omit<MoodEntry, 'id' | 'createdAt'>) => {
    if (!user) return;

    const id = `${Date.now()}`;
    const newEntry: MoodEntry = {
      ...entry,
      id,
      createdAt: new Date(),
    };

    await setUserDocument(user.uid, 'moodEntries', id, newEntry);
    await fetchEntries();
    return newEntry;
  };

  return { entries, loading, error, saveMoodEntry, refetch: fetchEntries };
}

export function useJournalEntries(limitCount: number = 20) {
  const { user } = useAuth();
  const [entries, setEntries] = useState<JournalEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const fetchEntries = useCallback(async () => {
    if (!user) return;

    try {
      setLoading(true);
      const data = await getUserSubcollection<JournalEntry>(
        user.uid,
        'journalEntries',
        [orderBy('timestamp', 'desc'), limit(limitCount)]
      );
      setEntries(data);
    } catch (err) {
      setError(err as Error);
    } finally {
      setLoading(false);
    }
  }, [user, limitCount]);

  useEffect(() => {
    fetchEntries();
  }, [fetchEntries]);

  const saveJournalEntry = async (entry: Omit<JournalEntry, 'id' | 'createdAt' | 'updatedAt'>) => {
    if (!user) return;

    const id = `${Date.now()}`;
    const newEntry: JournalEntry = {
      ...entry,
      id,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    await setUserDocument(user.uid, 'journalEntries', id, newEntry);
    await fetchEntries();
    return newEntry;
  };

  const updateJournalEntry = async (id: string, updates: Partial<JournalEntry>) => {
    if (!user) return;

    const existingEntry = entries.find(e => e.id === id);
    if (!existingEntry) return;

    const updatedEntry: JournalEntry = {
      ...existingEntry,
      ...updates,
      updatedAt: new Date(),
    };

    await setUserDocument(user.uid, 'journalEntries', id, updatedEntry);
    await fetchEntries();
    return updatedEntry;
  };

  return { entries, loading, error, saveJournalEntry, updateJournalEntry, refetch: fetchEntries };
}

export function useMoodStats() {
  const { user } = useAuth();
  const [stats, setStats] = useState({
    averageMood: 0,
    moodTrend: 'stable' as 'improving' | 'declining' | 'stable',
    averageAnxiety: 0,
    averageDepression: 0,
    averageApathy: 0,
    totalEntries: 0,
    streakDays: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      if (!user) return;

      try {
        const entries = await getUserSubcollection<MoodEntry>(
          user.uid,
          'moodEntries',
          [orderBy('timestamp', 'desc'), limit(30)]
        );

        if (entries.length === 0) {
          setLoading(false);
          return;
        }

        // Calculate averages
        const totalMood = entries.reduce((acc, e) => acc + e.moodScore, 0);
        const totalAnxiety = entries.reduce((acc, e) => acc + e.anxietyLevel, 0);
        const totalDepression = entries.reduce((acc, e) => acc + e.depressionLevel, 0);
        const totalApathy = entries.reduce((acc, e) => acc + e.apathyLevel, 0);

        // Calculate trend (compare first half to second half)
        const midpoint = Math.floor(entries.length / 2);
        const recentEntries = entries.slice(0, midpoint);
        const olderEntries = entries.slice(midpoint);

        const recentAvg = recentEntries.reduce((acc, e) => acc + e.moodScore, 0) / recentEntries.length;
        const olderAvg = olderEntries.reduce((acc, e) => acc + e.moodScore, 0) / olderEntries.length;

        let trend: 'improving' | 'declining' | 'stable' = 'stable';
        if (recentAvg > olderAvg + 0.3) trend = 'improving';
        else if (recentAvg < olderAvg - 0.3) trend = 'declining';

        // Calculate streak
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        let streakDays = 0;
        const checkDate = new Date(today);

        for (let i = 0; i < 30; i++) {
          const dayEntry = entries.find(e => {
            const entryDate = new Date(e.timestamp);
            entryDate.setHours(0, 0, 0, 0);
            return entryDate.getTime() === checkDate.getTime();
          });

          if (dayEntry) {
            streakDays++;
            checkDate.setDate(checkDate.getDate() - 1);
          } else {
            break;
          }
        }

        setStats({
          averageMood: Math.round((totalMood / entries.length) * 10) / 10,
          moodTrend: trend,
          averageAnxiety: Math.round((totalAnxiety / entries.length) * 10) / 10,
          averageDepression: Math.round((totalDepression / entries.length) * 10) / 10,
          averageApathy: Math.round((totalApathy / entries.length) * 10) / 10,
          totalEntries: entries.length,
          streakDays,
        });
      } catch (err) {
        console.error('Error fetching mood stats:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, [user]);

  return { stats, loading };
}

// Convert mood level to numeric score
export function moodToScore(mood: MoodLevel): 1 | 2 | 3 | 4 | 5 {
  const scores: Record<MoodLevel, 1 | 2 | 3 | 4 | 5> = {
    very_low: 1,
    low: 2,
    okay: 3,
    good: 4,
    great: 5,
  };
  return scores[mood];
}

// Convert numeric score to mood level
export function scoreToMood(score: number): MoodLevel {
  if (score <= 1) return 'very_low';
  if (score <= 2) return 'low';
  if (score <= 3) return 'okay';
  if (score <= 4) return 'good';
  return 'great';
}
