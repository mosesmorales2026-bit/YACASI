export type SkillDimension =
  | "vocabulary"
  | "grammar"
  | "listening"
  | "speaking"
  | "pronunciation"
  | "reading"
  | "confidence";

export type MemoryCategory =
  | "learning_goal"
  | "preference"
  | "strength"
  | "weakness"
  | "recent_context"
  | "conversation_summary"
  | "completed_milestone";

export type MemorySensitivity =
  | "standard"
  | "sensitive"
  | "restricted";

export interface LearnerGoal {
  id: string;
  learnerId: string;
  title: string;
  targetLanguage: string;
  targetDate?: string;
  priority: number;
  active: boolean;
  createdAt: string;
}

export interface LearnerPreference {
  learnerId: string;
  preferredSessionMinutes: number;
  preferredDifficulty:
    | "comfortable"
    | "balanced"
    | "challenging";
  preferredPracticeModes: string[];
  correctionStyle:
    | "immediate"
    | "end_of_turn"
    | "summary";
  coachingTone:
    | "encouraging"
    | "direct"
    | "balanced";
  explanationLanguage:
    | "english"
    | "spanish"
    | "bilingual";
}

export interface LearnerMemory {
  id: string;
  learnerId: string;
  category: MemoryCategory;
  content: string;
  sensitivity: MemorySensitivity;
  confidence: number;
  source: string;
  expiresAt?: string;
  createdAt: string;
  updatedAt: string;
}

export interface SkillSignal {
  learnerId: string;
  dimension: SkillDimension;
  skillKey: string;
  score: number;
  confidence: number;
  evidenceCount: number;
  lastObservedAt: string;
}

export interface AdaptiveRecommendation {
  learnerId: string;
  recommendationType:
    | "mission"
    | "review"
    | "conversation"
    | "pronunciation"
    | "rest";
  referenceId?: string;
  rationale: string;
  priority: number;
  estimatedMinutes: number;
  generatedAt: string;
}

export interface DailyPracticePlan {
  learnerId: string;
  date: string;
  targetMinutes: number;
  recommendations: AdaptiveRecommendation[];
  focusDimensions: SkillDimension[];
  explanation: string;
}

export interface ConversationMemorySummary {
  learnerId: string;
  conversationId: string;
  summary: string;
  newVocabulary: string[];
  recurringErrors: string[];
  confidenceSignals: string[];
  durableMemories: LearnerMemory[];
  generatedAt: string;
}
