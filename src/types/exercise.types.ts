import type { ExerciseType } from './user.types';
import type { MedicationState } from './medication.types';

export type Difficulty = 'beginner' | 'intermediate' | 'advanced';
export type Intensity = 'light' | 'moderate' | 'vigorous';

export interface Exercise {
  id: string;
  name: string;
  description: string;
  type: ExerciseType;
  difficulty: Difficulty;
  durationSeconds: number;
  instructions: string[];
  safetyTips: string[];
  modifications: string[];
  imageUrl?: string;
  videoUrl?: string;
  pdBenefits: string[];
  contraindications?: string[];
  requiresOnState: boolean;
  dualTaskCompatible: boolean;
  muscleGroups?: string[];
  equipment?: string[];
  isActive: boolean;
}

export interface SessionExercise {
  exerciseId: string;
  name: string;
  type: ExerciseType;
  durationSeconds: number;
  sets?: number;
  reps?: number;
  intensity: Intensity;
  completed: boolean;
}

export interface CognitiveTaskResult {
  taskId: string;
  taskName: string;
  correct: boolean;
  responseTimeMs: number;
}

export interface ExerciseSession {
  id: string;
  date: Date;
  startTime: Date;
  endTime: Date;
  durationMinutes: number;
  routineId?: string;
  exercises: SessionExercise[];
  dualTaskEnabled: boolean;
  cognitiveTasksCompleted?: CognitiveTaskResult[];
  safetyCheckPassed: boolean;
  medicationState: MedicationState;
  notes?: string;
  pointsEarned: number;
  createdAt: Date;
}

export interface RoutineExercise {
  exerciseId: string;
  name: string;
  type: ExerciseType;
  order: number;
  durationSeconds: number;
  sets?: number;
  reps?: number;
  restSeconds: number;
}

export interface ExerciseRoutine {
  id: string;
  name: string;
  description?: string;
  exercises: RoutineExercise[];
  totalDurationMinutes: number;
  exerciseTypes: ExerciseType[];
  scheduledDays: number[];
  reminderTime?: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface CognitiveTask {
  id: string;
  name: string;
  description: string;
  type: 'counting' | 'word' | 'memory' | 'pattern';
  difficulty: Difficulty;
  prompt: string;
  correctAnswer: string | number;
  options?: string[];
  timeLimit?: number;
}

export interface WeeklyExerciseStats {
  totalMinutes: number;
  goalMinutes: number;
  percentComplete: number;
  sessionCount: number;
  byType: Record<ExerciseType, number>;
}

export { ExerciseType };
