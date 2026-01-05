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
import type {
  MedicationLog,
  OnOffState,
  DBSSettings,
  SymptomLog,
} from '@/types';

export function useMedicationLogs(limitCount: number = 10) {
  const { user } = useAuth();
  const [logs, setLogs] = useState<MedicationLog[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const fetchLogs = useCallback(async () => {
    if (!user) return;

    try {
      setLoading(true);
      const data = await getUserSubcollection<MedicationLog>(
        user.uid,
        'medicationLogs',
        [orderBy('timestamp', 'desc'), limit(limitCount)]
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

  const addLog = async (log: Omit<MedicationLog, 'id' | 'createdAt'>) => {
    if (!user) return;

    const id = `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    const newLog = {
      ...log,
      id,
      createdAt: new Date(),
    };

    await setUserDocument(user.uid, 'medicationLogs', id, newLog);
    await fetchLogs();
    return newLog;
  };

  const deleteLog = async (logId: string) => {
    if (!user) return;
    await deleteUserDocument(user.uid, 'medicationLogs', logId);
    await fetchLogs();
  };

  return { logs, loading, error, addLog, deleteLog, refetch: fetchLogs };
}

export function useOnOffStates(limitCount: number = 20) {
  const { user } = useAuth();
  const [states, setStates] = useState<OnOffState[]>([]);
  const [currentState, setCurrentState] = useState<OnOffState | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const fetchStates = useCallback(async () => {
    if (!user) return;

    try {
      setLoading(true);
      const data = await getUserSubcollection<OnOffState>(
        user.uid,
        'onOffStates',
        [orderBy('startTime', 'desc'), limit(limitCount)]
      );
      setStates(data);

      // Find current (ongoing) state
      const ongoing = data.find((s) => !s.endTime);
      setCurrentState(ongoing || null);
    } catch (err) {
      setError(err as Error);
    } finally {
      setLoading(false);
    }
  }, [user, limitCount]);

  useEffect(() => {
    fetchStates();
  }, [fetchStates]);

  const logState = async (
    state: 'on' | 'off' | 'dyskinesia',
    severity?: 1 | 2 | 3 | 4 | 5,
    notes?: string
  ) => {
    if (!user) return;

    // End current state if exists
    if (currentState) {
      const endTime = new Date();
      const durationMinutes = Math.round(
        (endTime.getTime() - new Date(currentState.startTime).getTime()) / 60000
      );

      await setUserDocument(user.uid, 'onOffStates', currentState.id, {
        ...currentState,
        endTime,
        durationMinutes,
      });
    }

    // Create new state
    const id = `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    const newState: OnOffState = {
      id,
      state,
      startTime: new Date(),
      severity,
      notes,
      createdAt: new Date(),
    };

    await setUserDocument(user.uid, 'onOffStates', id, newState);
    await fetchStates();
    return newState;
  };

  return { states, currentState, loading, error, logState, refetch: fetchStates };
}

export function useDBSSettings() {
  const { user } = useAuth();
  const [settings, setSettings] = useState<DBSSettings[]>([]);
  const [currentSettings, setCurrentSettings] = useState<DBSSettings | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const fetchSettings = useCallback(async () => {
    if (!user) return;

    try {
      setLoading(true);
      const data = await getUserSubcollection<DBSSettings>(
        user.uid,
        'dbsSettings',
        [orderBy('timestamp', 'desc'), limit(20)]
      );
      setSettings(data);

      // Find current settings
      const current = data.find((s) => s.isCurrentSetting);
      setCurrentSettings(current || null);
    } catch (err) {
      setError(err as Error);
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    fetchSettings();
  }, [fetchSettings]);

  const saveSettings = async (settings: Omit<DBSSettings, 'id' | 'createdAt' | 'updatedAt'>) => {
    if (!user) return;

    // Mark all existing as not current
    for (const existing of await getUserSubcollection<DBSSettings>(user.uid, 'dbsSettings', [])) {
      if (existing.isCurrentSetting) {
        await setUserDocument(user.uid, 'dbsSettings', existing.id, {
          ...existing,
          isCurrentSetting: false,
        });
      }
    }

    const id = `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    const newSettings: DBSSettings = {
      ...settings,
      id,
      isCurrentSetting: true,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    await setUserDocument(user.uid, 'dbsSettings', id, newSettings);
    await fetchSettings();
    return newSettings;
  };

  return { settings, currentSettings, loading, error, saveSettings, refetch: fetchSettings };
}

export function useSymptomLogs(limitCount: number = 10) {
  const { user } = useAuth();
  const [logs, setLogs] = useState<SymptomLog[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const fetchLogs = useCallback(async () => {
    if (!user) return;

    try {
      setLoading(true);
      const data = await getUserSubcollection<SymptomLog>(
        user.uid,
        'symptomLogs',
        [orderBy('timestamp', 'desc'), limit(limitCount)]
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

  const addLog = async (log: Omit<SymptomLog, 'id' | 'createdAt'>) => {
    if (!user) return;

    const id = `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    const newLog: SymptomLog = {
      ...log,
      id,
      createdAt: new Date(),
    };

    await setUserDocument(user.uid, 'symptomLogs', id, newLog);
    await fetchLogs();
    return newLog;
  };

  return { logs, loading, error, addLog, refetch: fetchLogs };
}

export function useTodayStats() {
  const { user } = useAuth();
  const [stats, setStats] = useState({
    medicationsTaken: 0,
    onTimePercentage: 0,
    currentState: 'unknown' as 'on' | 'off' | 'dyskinesia' | 'unknown',
    symptomCheckIns: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      if (!user) return;

      try {
        const today = getTodayDateString();

        // Get today's medication logs
        const medLogs = await getUserSubcollection<MedicationLog>(
          user.uid,
          'medicationLogs',
          [orderBy('timestamp', 'desc'), limit(50)]
        );

        const todayMeds = medLogs.filter((log) => {
          const logDate = new Date(log.timestamp).toISOString().split('T')[0];
          return logDate === today;
        });

        const onTimeMeds = todayMeds.filter((log) => log.takenOnTime);

        // Get current on/off state
        const states = await getUserSubcollection<OnOffState>(
          user.uid,
          'onOffStates',
          [orderBy('startTime', 'desc'), limit(1)]
        );

        const currentState = states[0]?.endTime ? 'unknown' : states[0]?.state || 'unknown';

        // Get today's symptom logs
        const symptomLogs = await getUserSubcollection<SymptomLog>(
          user.uid,
          'symptomLogs',
          [orderBy('timestamp', 'desc'), limit(20)]
        );

        const todaySymptoms = symptomLogs.filter((log) => {
          const logDate = new Date(log.timestamp).toISOString().split('T')[0];
          return logDate === today;
        });

        setStats({
          medicationsTaken: todayMeds.length,
          onTimePercentage:
            todayMeds.length > 0
              ? Math.round((onTimeMeds.length / todayMeds.length) * 100)
              : 0,
          currentState: currentState as 'on' | 'off' | 'dyskinesia' | 'unknown',
          symptomCheckIns: todaySymptoms.length,
        });
      } catch (err) {
        console.error('Error fetching today stats:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, [user]);

  return { stats, loading };
}
