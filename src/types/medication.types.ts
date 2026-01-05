export type MedicationState = 'on' | 'off' | 'dyskinesia' | 'unknown';

export interface MedicationLog {
  id: string;
  timestamp: Date;
  medication: string;
  dosage: string;
  scheduled: boolean;
  takenOnTime: boolean;
  effectivenessRating?: 1 | 2 | 3 | 4 | 5;
  onsetMinutes?: number;
  durationMinutes?: number;
  sideEffects?: string[];
  notes?: string;
  createdAt: Date;
}

export interface OnOffState {
  id: string;
  state: MedicationState;
  startTime: Date;
  endTime?: Date;
  durationMinutes?: number;
  severity?: 1 | 2 | 3 | 4 | 5;
  lastMedicationId?: string;
  minutesSinceLastMed?: number;
  activities?: string[];
  notes?: string;
  createdAt: Date;
}

export interface DBSSettings {
  id: string;
  timestamp: Date;

  // Left side
  leftAmplitude: number;
  leftPulseWidth: number;
  leftFrequency: number;
  leftContact: string;

  // Right side
  rightAmplitude: number;
  rightPulseWidth: number;
  rightFrequency: number;
  rightContact: string;

  // Overall
  isCurrentSetting: boolean;
  changedBy: 'clinic' | 'patient';
  reason?: string;

  // Outcomes
  effectiveness?: 1 | 2 | 3 | 4 | 5;
  sideEffects?: string[];
  sleepQualityCorrelation?: number;

  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface SymptomRating {
  level: 0 | 1 | 2 | 3 | 4;
}

export interface MotorSymptoms {
  tremor: 0 | 1 | 2 | 3 | 4;
  rigidity: 0 | 1 | 2 | 3 | 4;
  bradykinesia: 0 | 1 | 2 | 3 | 4;
  gaitDifficulty: 0 | 1 | 2 | 3 | 4;
  balance: 0 | 1 | 2 | 3 | 4;
  dyskinesia: 0 | 1 | 2 | 3 | 4;
}

export interface NonMotorSymptoms {
  fatigue: 0 | 1 | 2 | 3 | 4;
  pain: 0 | 1 | 2 | 3 | 4;
  constipation: 0 | 1 | 2 | 3 | 4;
  urinaryUrgency: 0 | 1 | 2 | 3 | 4;
  dizziness: 0 | 1 | 2 | 3 | 4;
  drooling: 0 | 1 | 2 | 3 | 4;
  swallowing: 0 | 1 | 2 | 3 | 4;
  speech: 0 | 1 | 2 | 3 | 4;
}

export interface CognitionSymptoms {
  concentration: 0 | 1 | 2 | 3 | 4;
  memory: 0 | 1 | 2 | 3 | 4;
  wordFinding: 0 | 1 | 2 | 3 | 4;
}

export interface SymptomLog {
  id: string;
  timestamp: Date;
  motorSymptoms: MotorSymptoms;
  nonMotorSymptoms: NonMotorSymptoms;
  cognition: CognitionSymptoms;
  medicationState: MedicationState;
  currentDBSSettingsId?: string;
  overallRating: 1 | 2 | 3 | 4 | 5;
  notes?: string;
  createdAt: Date;
}

// Common medications for Parkinson's
export const COMMON_PD_MEDICATIONS = [
  'Levodopa/Carbidopa (Sinemet)',
  'Pramipexole (Mirapex)',
  'Ropinirole (Requip)',
  'Rasagiline (Azilect)',
  'Selegiline (Eldepryl)',
  'Entacapone (Comtan)',
  'Amantadine',
  'Trihexyphenidyl (Artane)',
  'Benztropine (Cogentin)',
  'Apomorphine (Apokyn)',
] as const;

// Symptom severity labels
export const SYMPTOM_SEVERITY_LABELS: Record<0 | 1 | 2 | 3 | 4, string> = {
  0: 'None',
  1: 'Mild',
  2: 'Moderate',
  3: 'Significant',
  4: 'Severe',
};
