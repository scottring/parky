export type MoodLevel = 'great' | 'good' | 'okay' | 'low' | 'very_low';
export type JournalType = 'text' | 'video' | 'audio';
export type VisualizationCategory = 'relaxation' | 'sleep' | 'pain_management' | 'movement' | 'self_efficacy';

export interface MoodEntry {
  id: string;
  timestamp: Date;

  // Core mood
  mood: MoodLevel;
  moodScore: 1 | 2 | 3 | 4 | 5;

  // Specific emotions
  emotions: string[];

  // Anxiety/Depression specific
  anxietyLevel: 0 | 1 | 2 | 3 | 4;
  depressionLevel: 0 | 1 | 2 | 3 | 4;
  apathyLevel: 0 | 1 | 2 | 3 | 4;

  // Self-efficacy
  selfEfficacyScore: 1 | 2 | 3 | 4 | 5;

  // Context
  triggers?: string[];
  copingStrategiesUsed?: string[];

  notes?: string;
  createdAt: Date;
}

export interface JournalEntry {
  id: string;
  timestamp: Date;

  type: JournalType;

  // Text content
  title?: string;
  content?: string;

  // Media content
  mediaUrl?: string;
  mediaDurationSeconds?: number;
  thumbnailUrl?: string;

  // Future-self prompts
  promptUsed?: string;
  toFutureSelf: boolean;
  scheduledRevealDate?: Date;

  // Categorization
  tags: string[];
  mood?: MoodLevel;

  isPrivate: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface Visualization {
  id: string;
  title: string;
  description: string;

  category: VisualizationCategory;
  durationMinutes: number;

  // Content
  audioUrl: string;
  transcript: string;

  // Imagery
  thumbnailUrl: string;
  backgroundImageUrl?: string;

  // PD-specific
  pdFocus?: ('tremor' | 'rigidity' | 'anxiety' | 'sleep' | 'confidence')[];

  isActive: boolean;
  sortOrder: number;
}

// Mood level details
export const MOOD_LEVELS: Record<MoodLevel, { label: string; emoji: string; color: string }> = {
  great: { label: 'Great', emoji: '😊', color: 'text-success' },
  good: { label: 'Good', emoji: '🙂', color: 'text-success-light' },
  okay: { label: 'Okay', emoji: '😐', color: 'text-secondary' },
  low: { label: 'Low', emoji: '😔', color: 'text-warning' },
  very_low: { label: 'Very Low', emoji: '😢', color: 'text-error' },
};

// Common emotions for tracking
export const COMMON_EMOTIONS = [
  'Happy',
  'Hopeful',
  'Grateful',
  'Calm',
  'Content',
  'Anxious',
  'Worried',
  'Frustrated',
  'Sad',
  'Angry',
  'Overwhelmed',
  'Lonely',
  'Motivated',
  'Proud',
  'Tired',
] as const;

// Common coping strategies
export const COPING_STRATEGIES = [
  'Deep breathing',
  'Meditation',
  'Exercise',
  'Talking to someone',
  'Journaling',
  'Listening to music',
  'Going outside',
  'Visualization',
  'Progressive muscle relaxation',
  'Prayer/spirituality',
] as const;

// Future-self journal prompts
export const FUTURE_SELF_PROMPTS = [
  "Describe tomorrow's successful morning routine as if it already happened.",
  "Write about completing your exercise routine with ease.",
  "Describe a moment of joy you'll experience this week.",
  "Write about moving freely and confidently.",
  "Describe yourself feeling calm and at peace.",
  "Write about a goal you achieved and how it felt.",
  "Describe a challenging situation you handled well.",
  "Write about feeling strong and capable.",
] as const;
