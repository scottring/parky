// User types
export * from './user.types';

// Exercise types
export * from './exercise.types';

// Medication types
export * from './medication.types';

// Sleep types
export {
  type AwakeningReason,
  type Awakening,
  type Nap,
  type SleepHygieneChecklist,
  type SleepEntry,
  type SleepStats,
  SLEEP_HYGIENE_TIPS,
  NASA_NAP_DURATION_MINUTES,
} from './sleep.types';

// Nutrition types
export * from './nutrition.types';

// Mental health types
export * from './mentalHealth.types';

// Gamification types - rename conflicting types
export {
  type BadgeCategory,
  type BadgeRarity,
  type RequirementType,
  type BadgeRequirement,
  type Badge,
  type UserBadge,
  type ExerciseStats as GamificationExerciseStats,
  type NutritionStats as GamificationNutritionStats,
  type SleepStats as GamificationSleepStats,
  type MedicationStats as GamificationMedicationStats,
  type MentalHealthStats as GamificationMentalHealthStats,
  type GamificationStats,
  POINT_VALUES,
  LEVEL_THRESHOLDS,
  RARITY_COLORS,
} from './gamification.types';
