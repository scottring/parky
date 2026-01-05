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
import type { NutritionLog, HydrationLog, HydrationEntry } from '@/types';
import { DEFAULT_HYDRATION_GOAL_ML } from '@/types/nutrition.types';

export function useNutritionLogs(limitCount: number = 14) {
  const { user } = useAuth();
  const [logs, setLogs] = useState<NutritionLog[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const fetchLogs = useCallback(async () => {
    if (!user) return;

    try {
      setLoading(true);
      const data = await getUserSubcollection<NutritionLog>(
        user.uid,
        'nutritionLogs',
        [orderBy('date', 'desc'), limit(limitCount)]
      );
      setLogs(data);
    } catch (err) {
      setError(err as Error);
    } finally {
      setLoading(false);
    }
  }, [user, limitCount]);

  useEffect(() => {
    fetchLogs();
  }, [fetchLogs]);

  const saveLog = async (log: Omit<NutritionLog, 'id' | 'createdAt' | 'updatedAt'>) => {
    if (!user) return;

    const newLog: NutritionLog = {
      ...log,
      id: log.date,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    await setUserDocument(user.uid, 'nutritionLogs', log.date, newLog);
    await fetchLogs();
    return newLog;
  };

  const getTodayLog = async (): Promise<NutritionLog | null> => {
    if (!user) return null;
    const today = getTodayDateString();
    return await getUserDocument<NutritionLog>(user.uid, 'nutritionLogs', today);
  };

  return { logs, loading, error, saveLog, getTodayLog, refetch: fetchLogs };
}

export function useHydrationLog() {
  const { user } = useAuth();
  const [todayLog, setTodayLog] = useState<HydrationLog | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchTodayLog = useCallback(async () => {
    if (!user) return;

    try {
      setLoading(true);
      const today = getTodayDateString();
      const log = await getUserDocument<HydrationLog>(user.uid, 'hydrationLogs', today);

      if (log) {
        setTodayLog(log);
      } else {
        // Create a new log for today
        const newLog: HydrationLog = {
          id: today,
          date: today,
          entries: [],
          totalMl: 0,
          goalMl: DEFAULT_HYDRATION_GOAL_ML,
          goalMet: false,
          createdAt: new Date(),
          updatedAt: new Date(),
        };
        setTodayLog(newLog);
      }
    } catch (err) {
      console.error('Error fetching hydration log:', err);
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    fetchTodayLog();
  }, [fetchTodayLog]);

  const addEntry = async (amountMl: number, type: HydrationEntry['type'] = 'water') => {
    if (!user || !todayLog) return;

    const entry: HydrationEntry = {
      id: `${Date.now()}`,
      time: new Date(),
      amountMl,
      type,
    };

    const newEntries = [...todayLog.entries, entry];
    const newTotal = newEntries.reduce((acc, e) => acc + e.amountMl, 0);

    const updatedLog: HydrationLog = {
      ...todayLog,
      entries: newEntries,
      totalMl: newTotal,
      goalMet: newTotal >= todayLog.goalMl,
      updatedAt: new Date(),
    };

    await setUserDocument(user.uid, 'hydrationLogs', todayLog.date, updatedLog);
    setTodayLog(updatedLog);
    return entry;
  };

  const removeEntry = async (entryId: string) => {
    if (!user || !todayLog) return;

    const newEntries = todayLog.entries.filter(e => e.id !== entryId);
    const newTotal = newEntries.reduce((acc, e) => acc + e.amountMl, 0);

    const updatedLog: HydrationLog = {
      ...todayLog,
      entries: newEntries,
      totalMl: newTotal,
      goalMet: newTotal >= todayLog.goalMl,
      updatedAt: new Date(),
    };

    await setUserDocument(user.uid, 'hydrationLogs', todayLog.date, updatedLog);
    setTodayLog(updatedLog);
  };

  const setGoal = async (goalMl: number) => {
    if (!user || !todayLog) return;

    const updatedLog: HydrationLog = {
      ...todayLog,
      goalMl,
      goalMet: todayLog.totalMl >= goalMl,
      updatedAt: new Date(),
    };

    await setUserDocument(user.uid, 'hydrationLogs', todayLog.date, updatedLog);
    setTodayLog(updatedLog);
  };

  return { todayLog, loading, addEntry, removeEntry, setGoal, refetch: fetchTodayLog };
}

export function useNutritionStats() {
  const { user } = useAuth();
  const [stats, setStats] = useState({
    averageCalories: 0,
    averageProtein: 0,
    averageMindScore: 0,
    totalLogs: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      if (!user) return;

      try {
        const logs = await getUserSubcollection<NutritionLog>(
          user.uid,
          'nutritionLogs',
          [orderBy('date', 'desc'), limit(30)]
        );

        if (logs.length === 0) {
          setLoading(false);
          return;
        }

        const totalCalories = logs.reduce((acc, l) => acc + l.totalCalories, 0);
        const totalProtein = logs.reduce((acc, l) => acc + l.totalProtein, 0);
        const totalMindScore = logs.reduce((acc, l) => acc + l.mindScore, 0);

        setStats({
          averageCalories: Math.round(totalCalories / logs.length),
          averageProtein: Math.round(totalProtein / logs.length),
          averageMindScore: Math.round((totalMindScore / logs.length) * 10) / 10,
          totalLogs: logs.length,
        });
      } catch (err) {
        console.error('Error fetching nutrition stats:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, [user]);

  return { stats, loading };
}
