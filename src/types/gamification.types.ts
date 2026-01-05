export type BadgeCategory =
  | 'exercise'
  | 'nutrition'
  | 'sleep'
  | 'medication'
  | 'mental_health'
  | 'streak'
  | 'milestone';

export type BadgeRarity = 'common' | 'rare' | 'epic' | 'legendary';
export type RequirementType = 'count' | 'streak' | 'total' | 'milestone';

export interface BadgeRequirement {
  type: RequirementType;
  metric: string;
  target: number;
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  category: BadgeCategory;
  requirement: BadgeRequirement;
  pointsValue: number;
  rarity: BadgeRarity;
  isActive: boolean;
}

export interface UserBadge {
  id: string;
  badgeId: string;
  badgeName: string;
  badgeDescription: string;
  badgeIcon: string;
  category: BadgeCategory;
  earnedAt: Date;
  pointsAwarded: number;
  currentProgress?: number;
  targetProgress?: number;
}

export interface ExerciseStats {
  totalSessions: number;
  totalMinutes: number;
  weeklyMinutesGoalMet: number;
  favoriteExerciseType: string;
}

export interface NutritionStats {
  daysLogged: number;
  hydrationGoalsMet: number;
  averageMINDScore: number;
}

export interface SleepStats {
  entriesLogged: number;
  averageSleepHours: number;
  hygieneStreakDays: number;
}

export interface MedicationStats {
  logsCount: number;
  onTimePercentage: number;
}

export interface MentalHealthStats {
  journalEntries: number;
  moodCheckIns: number;
  visualizationsCompleted: number;
}

export interface GamificationStats {
  // Points
  totalPoints: number;
  pointsThisWeek: number;
  pointsThisMonth: number;

  // Streaks
  currentStreak: number;
  longestStreak: number;
  lastActivityDate: string;

  // Levels
  level: number;
  experiencePoints: number;
  pointsToNextLevel: number;

  // Module-specific stats
  exerciseStats: ExerciseStats;
  nutritionStats: NutritionStats;
  sleepStats: SleepStats;
  medicationStats: MedicationStats;
  mentalHealthStats: MentalHealthStats;

  updatedAt: Date;
}

// Point values for activities
export const POINT_VALUES = {
  // Exercise
  exerciseSessionComplete: 50,
  exerciseGoalMet: 100,
  dualTaskComplete: 25,

  // Nutrition
  mealLogged: 10,
  hydrationGoalMet: 25,
  mindDietCompliant: 50,

  // Sleep
  sleepEntryLogged: 20,
  sleepHygieneAllItems: 30,
  nasaNapComplete: 15,

  // Medication
  medicationLogged: 10,
  symptomCheckIn: 15,
  dbsSettingLogged: 20,

  // Mental Health
  moodCheckIn: 15,
  journalEntry: 25,
  visualizationComplete: 30,
  futherSelfVideo: 50,

  // Streaks
  streakDay: 10,
  streakWeek: 100,
  streakMonth: 500,
} as const;

// Level thresholds
export const LEVEL_THRESHOLDS = [
  0,      // Level 1
  100,    // Level 2
  300,    // Level 3
  600,    // Level 4
  1000,   // Level 5
  1500,   // Level 6
  2100,   // Level 7
  2800,   // Level 8
  3600,   // Level 9
  4500,   // Level 10
  5500,   // Level 11
  6600,   // Level 12
  7800,   // Level 13
  9100,   // Level 14
  10500,  // Level 15
] as const;

// Badge rarity colors
export const RARITY_COLORS: Record<BadgeRarity, string> = {
  common: 'text-muted',
  rare: 'text-primary',
  epic: 'text-accent',
  legendary: 'text-secondary',
};
