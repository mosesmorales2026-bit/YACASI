export type SupportedLanguage = "en" | "es";
export type CefrLevel = "A1" | "A2" | "B1" | "B2";
export type SubscriptionTier = "free" | "pro" | "organization";

export interface LearnerProfile {
  id: string;
  displayName: string;
  nativeLanguage: SupportedLanguage;
  learningLanguage: SupportedLanguage;
  estimatedLevel: CefrLevel;
  currentMissionSequence: number;
  totalXp: number;
  streakDays: number;
  subscriptionTier: SubscriptionTier;
  createdAt: string;
  updatedAt: string;
}

export interface MissionProgress {
  learnerId: string;
  missionId: string;
  completed: boolean;
  score: number;
  xpEarned: number;
  attempts: number;
  lastCompletedAt?: string;
}

export interface LearningWeakness {
  learnerId: string;
  category: "grammar" | "pronunciation" | "vocabulary" | "listening" | "fluency" | "formality" | "naturalness";
  key: string;
  severity: number;
  evidenceCount: number;
  lastObservedAt: string;
}
