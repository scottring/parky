export type FontSize = 'normal' | 'large' | 'xl';

export interface AccessibilitySettings {
  largeTargets: boolean;
  highContrast: boolean;
  reduceMotion: boolean;
  voiceControl: boolean;
  fontSize: FontSize;
}

export type ExerciseType = 'aerobic' | 'strength' | 'balance' | 'flexibility';

export interface UserProfile {
  uid: string;
  email: string;
  displayName: string;
  photoURL?: string;
  createdAt: Date;
  updatedAt: Date;

  // Parkinson's specific
  diagnosisYear?: number;
  hasDBS: boolean;
  primaryMedications: string[];

  // Preferences
  weeklyExerciseGoal: number;
  preferredExerciseTypes: ExerciseType[];

  // Accessibility
  accessibilitySettings: AccessibilitySettings;

  // Gamification summary (denormalized)
  totalPoints: number;
  currentStreak: number;
  longestStreak: number;
  level: number;
  badgeCount: number;
}

export interface UserSettings {
  // Notifications
  notifications: {
    exerciseReminders: boolean;
    medicationReminders: boolean;
    hydrationReminders: boolean;
    sleepReminders: boolean;
    moodCheckIns: boolean;
    achievementAlerts: boolean;
  };

  reminderTimes: {
    morning: string;
    afternoon: string;
    evening: string;
    bedtime: string;
  };

  // Exercise preferences
  exercisePreferences: {
    preferredTypes: ExerciseType[];
    difficultyLevel: 'beginner' | 'intermediate' | 'advanced';
    dualTaskEnabled: boolean;
    safetyCheckEnabled: boolean;
  };

  // Display
  theme: 'light' | 'dark' | 'system';
  language: string;

  // Privacy
  dataExportFormat: 'pdf' | 'csv' | 'json';
  shareWithCaregivers: boolean;
  caregiverEmails: string[];

  updatedAt: Date;
}
