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
import type { SleepEntry, SleepStats, SleepHygieneChecklist } from '@/types';

export function useSleepEntries(limitCount: number = 14) {
  const { user } = useAuth();
  const [entries, setEntries] = useState<SleepEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const fetchEntries = useCallback(async () => {
    if (!user) return;

    try {
      setLoading(true);
      const data = await getUserSubcollection<SleepEntry>(
        user.uid,
        'sleepEntries',
        [orderBy('date', 'desc'), limit(limitCount)]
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

  const saveEntry = async (entry: Omit<SleepEntry, 'id' | 'createdAt' | 'updatedAt'>) => {
    if (!user) return;

    const newEntry: SleepEntry = {
      ...entry,
      id: entry.date,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    await setUserDocument(user.uid, 'sleepEntries', entry.date, newEntry);
    await fetchEntries();
    return newEntry;
  };

  const getTodayEntry = async (): Promise<SleepEntry | null> => {
    if (!user) return null;
    const today = getTodayDateString();
    return await getUserDocument<SleepEntry>(user.uid, 'sleepEntries', today);
  };

  return { entries, loading, error, saveEntry, getTodayEntry, refetch: fetchEntries };
}

export function useSleepStats() {
  const { user } = useAuth();
  const [stats, setStats] = useState<SleepStats>({
    averageSleepHours: 0,
    averageSleepQuality: 0,
    averageHygieneScore: 0,
    totalEntriesLogged: 0,
    streakDays: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      if (!user) return;

      try {
        const entries = await getUserSubcollection<SleepEntry>(
          user.uid,
          'sleepEntries',
          [orderBy('date', 'desc'), limit(30)]
        );

        if (entries.length === 0) {
          setLoading(false);
          return;
        }

        // Calculate averages
        const totalSleepHours = entries.reduce((acc, e) => acc + e.totalSleepMinutes / 60, 0);
        const totalQuality = entries.reduce((acc, e) => acc + e.sleepQuality, 0);
        const totalHygiene = entries.reduce((acc, e) => acc + e.hygieneScore, 0);

        // Calculate streak
        let streakDays = 0;
        const today = new Date();
        for (let i = 0; i < entries.length; i++) {
          const entryDate = new Date(entries[i].date);
          const expectedDate = new Date(today);
          expectedDate.setDate(expectedDate.getDate() - i);

          if (entryDate.toISOString().split('T')[0] === expectedDate.toISOString().split('T')[0]) {
            streakDays++;
          } else {
            break;
          }
        }

        setStats({
          averageSleepHours: Math.round((totalSleepHours / entries.length) * 10) / 10,
          averageSleepQuality: Math.round((totalQuality / entries.length) * 10) / 10,
          averageHygieneScore: Math.round((totalHygiene / entries.length) * 10) / 10,
          totalEntriesLogged: entries.length,
          streakDays,
        });
      } catch (err) {
        console.error('Error fetching sleep stats:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, [user]);

  return { stats, loading };
}

export function calculateHygieneScore(checklist: SleepHygieneChecklist): number {
  const items = Object.values(checklist);
  const completed = items.filter(Boolean).length;
  return Math.round((completed / items.length) * 100);
}

export function formatSleepDuration(minutes: number): string {
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  return `${hours}h ${mins}m`;
}
