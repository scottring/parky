'use client';

import { useState, useEffect, useCallback } from 'react';
import { useAuth } from '@/components/providers/AuthProvider';
import {
  getUserSubcollection,
  setUserDocument,
  deleteUserDocument,
  orderBy,
  limit,
  getTodayDateString,
} from '@/lib/firebase/firestore';
import type { ExerciseSession, ExerciseRoutine, WeeklyExerciseStats } from '@/types';
import { WEEKLY_EXERCISE_GOAL_MINUTES } from '@/lib/data/exercises';

export function useExerciseSessions(limitCount: number = 20) {
  const { user } = useAuth();
  const [sessions, setSessions] = useState<ExerciseSession[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const fetchSessions = useCallback(async () => {
    if (!user) return;

    try {
      setLoading(true);
      const data = await getUserSubcollection<ExerciseSession>(
        user.uid,
        'exerciseSessions',
        [orderBy('startTime', 'desc'), limit(limitCount)]
      );
      setSessions(data);
    } catch (err) {
      setError(err as Error);
    } finally {
      setLoading(false);
    }
  }, [user, limitCount]);

  useEffect(() => {
    fetchSessions();
  }, [fetchSessions]);

  const addSession = async (session: Omit<ExerciseSession, 'id' | 'createdAt'>) => {
    if (!user) return;

    const id = `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    const newSession: ExerciseSession = {
      ...session,
      id,
      createdAt: new Date(),
    };

    await setUserDocument(user.uid, 'exerciseSessions', id, newSession);
    await fetchSessions();
    return newSession;
  };

  const deleteSession = async (sessionId: string) => {
    if (!user) return;
    await deleteUserDocument(user.uid, 'exerciseSessions', sessionId);
    await fetchSessions();
  };

  return { sessions, loading, error, addSession, deleteSession, refetch: fetchSessions };
}

export function useExerciseRoutines() {
  const { user } = useAuth();
  const [routines, setRoutines] = useState<ExerciseRoutine[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const fetchRoutines = useCallback(async () => {
    if (!user) return;

    try {
      setLoading(true);
      const data = await getUserSubcollection<ExerciseRoutine>(
        user.uid,
        'exerciseRoutines',
        [orderBy('createdAt', 'desc')]
      );
      setRoutines(data);
    } catch (err) {
      setError(err as Error);
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    fetchRoutines();
  }, [fetchRoutines]);

  const saveRoutine = async (routine: Omit<ExerciseRoutine, 'id' | 'createdAt' | 'updatedAt'>) => {
    if (!user) return;

    const id = `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    const newRoutine: ExerciseRoutine = {
      ...routine,
      id,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    await setUserDocument(user.uid, 'exerciseRoutines', id, newRoutine);
    await fetchRoutines();
    return newRoutine;
  };

  const updateRoutine = async (routineId: string, updates: Partial<ExerciseRoutine>) => {
    if (!user) return;

    const routine = routines.find(r => r.id === routineId);
    if (!routine) return;

    await setUserDocument(user.uid, 'exerciseRoutines', routineId, {
      ...routine,
      ...updates,
      updatedAt: new Date(),
    });
    await fetchRoutines();
  };

  const deleteRoutine = async (routineId: string) => {
    if (!user) return;
    await deleteUserDocument(user.uid, 'exerciseRoutines', routineId);
    await fetchRoutines();
  };

  return { routines, loading, error, saveRoutine, updateRoutine, deleteRoutine, refetch: fetchRoutines };
}

export function useWeeklyStats() {
  const { user } = useAuth();
  const [stats, setStats] = useState<WeeklyExerciseStats>({
    totalMinutes: 0,
    goalMinutes: WEEKLY_EXERCISE_GOAL_MINUTES,
    percentComplete: 0,
    sessionCount: 0,
    byType: {
      aerobic: 0,
      strength: 0,
      balance: 0,
      flexibility: 0,
    },
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      if (!user) return;

      try {
        // Get sessions from the last 7 days
        const sessions = await getUserSubcollection<ExerciseSession>(
          user.uid,
          'exerciseSessions',
          [orderBy('startTime', 'desc'), limit(100)]
        );

        const oneWeekAgo = new Date();
        oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);

        const weekSessions = sessions.filter(s => {
          const sessionDate = new Date(s.startTime);
          return sessionDate >= oneWeekAgo;
        });

        const byType = {
          aerobic: 0,
          strength: 0,
          balance: 0,
          flexibility: 0,
        };

        weekSessions.forEach(session => {
          session.exercises.forEach(ex => {
            if (ex.type in byType) {
              byType[ex.type as keyof typeof byType] += Math.round(ex.durationSeconds / 60);
            }
          });
        });

        const totalMinutes = weekSessions.reduce((acc, s) => acc + s.durationMinutes, 0);

        setStats({
          totalMinutes,
          goalMinutes: WEEKLY_EXERCISE_GOAL_MINUTES,
          percentComplete: Math.min(100, Math.round((totalMinutes / WEEKLY_EXERCISE_GOAL_MINUTES) * 100)),
          sessionCount: weekSessions.length,
          byType,
        });
      } catch (err) {
        console.error('Error fetching weekly stats:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, [user]);

  return { stats, loading };
}

export function useTodayExercise() {
  const { user } = useAuth();
  const [todayMinutes, setTodayMinutes] = useState(0);
  const [todaySessions, setTodaySessions] = useState<ExerciseSession[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchToday = async () => {
      if (!user) return;

      try {
        const today = getTodayDateString();
        const sessions = await getUserSubcollection<ExerciseSession>(
          user.uid,
          'exerciseSessions',
          [orderBy('startTime', 'desc'), limit(50)]
        );

        const todaySess = sessions.filter(s => {
          const sessionDate = new Date(s.startTime).toISOString().split('T')[0];
          return sessionDate === today;
        });

        const minutes = todaySess.reduce((acc, s) => acc + s.durationMinutes, 0);

        setTodaySessions(todaySess);
        setTodayMinutes(minutes);
      } catch (err) {
        console.error('Error fetching today exercise:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchToday();
  }, [user]);

  return { todayMinutes, todaySessions, loading };
}
