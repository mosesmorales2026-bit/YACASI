import { CefrLevel, LearnerProfile, SubscriptionTier, SupportedLanguage } from "../../domain/product";

export interface LearnerProfileRow {
  id: string;
  display_name: string;
  native_language: SupportedLanguage;
  learning_language: SupportedLanguage;
  estimated_level: CefrLevel;
  current_mission_sequence: number;
  total_xp: number;
  streak_days: number;
  subscription_tier: SubscriptionTier;
  created_at: string;
  updated_at: string;
}

export interface CreateLearnerProfileInput {
  id: string;
  displayName: string;
  nativeLanguage: SupportedLanguage;
  learningLanguage: SupportedLanguage;
  estimatedLevel?: CefrLevel;
  currentMissionSequence?: number;
}

export interface UpdateLearnerProfileInput {
  displayName?: string;
  nativeLanguage?: SupportedLanguage;
  learningLanguage?: SupportedLanguage;
  estimatedLevel?: CefrLevel;
  currentMissionSequence?: number;
}

export function mapProfileRow(row: LearnerProfileRow): LearnerProfile {
  return {
    id: row.id,
    displayName: row.display_name,
    nativeLanguage: row.native_language,
    learningLanguage: row.learning_language,
    estimatedLevel: row.estimated_level,
    currentMissionSequence: row.current_mission_sequence,
    totalXp: row.total_xp,
    streakDays: row.streak_days,
    subscriptionTier: row.subscription_tier,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}
