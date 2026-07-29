export type AnalyticsEventName =
  | "app_opened"
  | "onboarding_started"
  | "onboarding_completed"
  | "placement_started"
  | "placement_completed"
  | "mission_started"
  | "mission_completed"
  | "daily_practice_started"
  | "daily_practice_completed"
  | "vocabulary_review_started"
  | "vocabulary_review_completed"
  | "ai_conversation_started"
  | "ai_conversation_completed"
  | "speech_recording_started"
  | "speech_assessment_completed"
  | "paywall_viewed"
  | "subscription_started"
  | "subscription_restored"
  | "offline_mission_downloaded"
  | "sync_completed"
  | "notification_opened";

export interface AnalyticsEvent {
  id: string;
  learnerId?: string;
  anonymousId: string;
  name: AnalyticsEventName;
  occurredAt: string;
  sessionId?: string;
  appVersion: string;
  platform?: "ios" | "android" | "web";
  properties: Record<string, string | number | boolean | null>;
}

export interface FunnelStep {
  name: string;
  users: number;
  conversionFromPrevious?: number;
  conversionFromStart?: number;
}

export interface LearningFunnel {
  name: string;
  periodStart: string;
  periodEnd: string;
  steps: FunnelStep[];
}

export interface ProductHealthSummary {
  activeLearners: number;
  newLearners: number;
  onboardingCompletionRate: number;
  placementCompletionRate: number;
  missionStartToCompleteRate: number;
  dailyPracticeCompletionRate: number;
  sevenDayRetentionRate: number;
  aiConversationCompletionRate: number;
  pronunciationCompletionRate: number;
  paywallConversionRate: number;
  offlineSyncSuccessRate: number;
}

export interface AnalyticsConsent {
  learnerId: string;
  productAnalyticsEnabled: boolean;
  learningAnalyticsEnabled: boolean;
  personalizationEnabled: boolean;
  updatedAt?: string;
}
