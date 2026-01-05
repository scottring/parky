export type AwakeningReason = 'bathroom' | 'pain' | 'restlessness' | 'dream' | 'other';

export interface Awakening {
  id: string;
  time: Date;
  durationMinutes: number;
  reason?: AwakeningReason;
}

export interface Nap {
  id: string;
  startTime: Date;
  durationMinutes: number;
  isNasaNap: boolean;
}

export interface SleepHygieneChecklist {
  noScreens1HourBefore: boolean;
  noCaffeine6HoursBefore: boolean;
  consistentBedtime: boolean;
  darkRoom: boolean;
  coolTemperature: boolean;
  noAlcohol: boolean;
  relaxationRoutine: boolean;
}

export interface SleepEntry {
  id: string;
  date: string; // YYYY-MM-DD

  // Core sleep diary
  bedtime: Date;
  wakeTime: Date;
  sleepLatencyMinutes: number;
  awakenings: Awakening[];

  totalSleepMinutes: number;
  sleepQuality: 1 | 2 | 3 | 4 | 5;

  // Sleep hygiene
  hygieneChecklist: SleepHygieneChecklist;
  hygieneScore: number;

  // Light therapy
  lightTherapyCompleted: boolean;
  lightTherapyDurationMinutes?: number;
  lightTherapyTime?: Date;

  // Naps
  naps: Nap[];

  // DBS correlation
  dbsSettingsId?: string;

  // PD-specific
  restlessLegsSymptoms: boolean;
  vividDreams: boolean;
  actingOutDreams: boolean;

  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface SleepStats {
  averageSleepHours: number;
  averageSleepQuality: number;
  averageHygieneScore: number;
  totalEntriesLogged: number;
  streakDays: number;
}

// Sleep hygiene tips
export const SLEEP_HYGIENE_TIPS: Record<keyof SleepHygieneChecklist, string> = {
  noScreens1HourBefore: 'Avoid screens (phone, TV, computer) 1 hour before bed',
  noCaffeine6HoursBefore: 'No caffeine within 6 hours of bedtime',
  consistentBedtime: 'Go to bed at the same time each night',
  darkRoom: 'Keep your bedroom dark',
  coolTemperature: 'Keep your room cool (65-68F / 18-20C)',
  noAlcohol: 'Avoid alcohol close to bedtime',
  relaxationRoutine: 'Practice a relaxation routine before bed',
};

// NASA nap duration (optimal is 26 minutes, max 40)
export const NASA_NAP_DURATION_MINUTES = 40;
