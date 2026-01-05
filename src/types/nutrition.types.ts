export type MealType = 'breakfast' | 'lunch' | 'dinner' | 'snack';
export type BeverageType = 'water' | 'tea' | 'coffee' | 'juice' | 'other';
export type SodiumLevel = 'low' | 'moderate' | 'high';

export type MINDFoodCategory =
  | 'green_leafy'
  | 'other_vegetables'
  | 'berries'
  | 'nuts'
  | 'whole_grains'
  | 'fish'
  | 'poultry'
  | 'beans'
  | 'olive_oil'
  | 'wine';

export interface FoodEntry {
  id: string;
  foodId?: string;
  name: string;
  portion: string;
  calories?: number;
  protein?: number;
  fiber?: number;
  isMINDCompliant: boolean;
  mindCategory?: MINDFoodCategory;
}

export interface Meal {
  id: string;
  type: MealType;
  time: Date;
  foods: FoodEntry[];
  notes?: string;
}

export interface NutritionLog {
  id: string;
  date: string; // YYYY-MM-DD

  meals: Meal[];

  // Aggregated daily totals
  totalCalories: number;
  totalProtein: number;
  totalFiber: number;
  mindScore: number; // 0-15 MIND diet score

  // Symptom-specific tracking
  fiberRich: boolean;
  sodiumIntake: SodiumLevel;

  // Medication timing
  proteinMealTimes: Date[];

  createdAt: Date;
  updatedAt: Date;
}

export interface HydrationEntry {
  id: string;
  time: Date;
  amountMl: number;
  type: BeverageType;
}

export interface HydrationLog {
  id: string;
  date: string; // YYYY-MM-DD

  entries: HydrationEntry[];

  totalMl: number;
  goalMl: number;
  goalMet: boolean;

  createdAt: Date;
  updatedAt: Date;
}

export interface Food {
  id: string;
  name: string;
  category: string;

  // Nutrition per 100g
  caloriesPer100g: number;
  proteinPer100g: number;
  fiberPer100g: number;

  // Diet compliance
  isMINDFood: boolean;
  mindCategory?: MINDFoodCategory;
  isMediterranean: boolean;

  // PD-specific
  helpsWith?: ('constipation' | 'low_bp' | 'energy' | 'hydration')[];
  avoidWith?: string[];

  servingSuggestion: string;
  imageUrl?: string;
}

// MIND diet scoring categories
export const MIND_DIET_CATEGORIES: Record<MINDFoodCategory, { name: string; servingsPerWeek: number }> = {
  green_leafy: { name: 'Green Leafy Vegetables', servingsPerWeek: 6 },
  other_vegetables: { name: 'Other Vegetables', servingsPerWeek: 7 },
  berries: { name: 'Berries', servingsPerWeek: 2 },
  nuts: { name: 'Nuts', servingsPerWeek: 5 },
  whole_grains: { name: 'Whole Grains', servingsPerWeek: 21 },
  fish: { name: 'Fish', servingsPerWeek: 1 },
  poultry: { name: 'Poultry', servingsPerWeek: 2 },
  beans: { name: 'Beans', servingsPerWeek: 3 },
  olive_oil: { name: 'Olive Oil', servingsPerWeek: 7 },
  wine: { name: 'Wine (optional)', servingsPerWeek: 7 },
};

// Default hydration goal in ml (8 glasses * 240ml)
export const DEFAULT_HYDRATION_GOAL_ML = 1920;

// Protein timing warning - minutes before Levodopa
export const LEVODOPA_PROTEIN_SPACING_MINUTES = 60;
