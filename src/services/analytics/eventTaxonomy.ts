import { AnalyticsEventName } from "../../domain/analytics";

export interface EventDefinition {
  name: AnalyticsEventName;
  category:
    | "activation"
    | "learning"
    | "engagement"
    | "monetization"
    | "reliability";
  requiredProperties: string[];
  containsSensitiveContent: boolean;
}

export const analyticsEventTaxonomy: Record<
  AnalyticsEventName,
  EventDefinition
> = {
  app_opened: {
    name: "app_opened",
    category: "engagement",
    requiredProperties: [],
    containsSensitiveContent: false,
  },
  onboarding_started: {
    name: "onboarding_started",
    category: "activation",
    requiredProperties: [],
    containsSensitiveContent: false,
  },
  onboarding_completed: {
    name: "onboarding_completed",
    category: "activation",
    requiredProperties: ["nativeLanguage", "learningLanguage"],
    containsSensitiveContent: false,
  },
  placement_started: {
    name: "placement_started",
    category: "activation",
    requiredProperties: [],
    containsSensitiveContent: false,
  },
  placement_completed: {
    name: "placement_completed",
    category: "activation",
    requiredProperties: ["level", "score", "startingMissionSequence"],
    containsSensitiveContent: false,
  },
  mission_started: {
    name: "mission_started",
    category: "learning",
    requiredProperties: ["missionId", "sequence"],
    containsSensitiveContent: false,
  },
  mission_completed: {
    name: "mission_completed",
    category: "learning",
    requiredProperties: ["missionId", "sequence", "score", "xpEarned"],
    containsSensitiveContent: false,
  },
  daily_practice_started: {
    name: "daily_practice_started",
    category: "learning",
    requiredProperties: ["activityCount"],
    containsSensitiveContent: false,
  },
  daily_practice_completed: {
    name: "daily_practice_completed",
    category: "learning",
    requiredProperties: ["completedActivities", "xpEarned"],
    containsSensitiveContent: false,
  },
  vocabulary_review_started: {
    name: "vocabulary_review_started",
    category: "learning",
    requiredProperties: ["queueSize"],
    containsSensitiveContent: false,
  },
  vocabulary_review_completed: {
    name: "vocabulary_review_completed",
    category: "learning",
    requiredProperties: ["reviewedCount"],
    containsSensitiveContent: false,
  },
  ai_conversation_started: {
    name: "ai_conversation_started",
    category: "learning",
    requiredProperties: [],
    containsSensitiveContent: false,
  },
  ai_conversation_completed: {
    name: "ai_conversation_completed",
    category: "learning",
    requiredProperties: ["turnCount", "score"],
    containsSensitiveContent: false,
  },
  speech_recording_started: {
    name: "speech_recording_started",
    category: "learning",
    requiredProperties: [],
    containsSensitiveContent: false,
  },
  speech_assessment_completed: {
    name: "speech_assessment_completed",
    category: "learning",
    requiredProperties: ["overallScore", "focusArea"],
    containsSensitiveContent: false,
  },
  paywall_viewed: {
    name: "paywall_viewed",
    category: "monetization",
    requiredProperties: ["reason"],
    containsSensitiveContent: false,
  },
  subscription_started: {
    name: "subscription_started",
    category: "monetization",
    requiredProperties: ["planId", "billingPeriod"],
    containsSensitiveContent: false,
  },
  subscription_restored: {
    name: "subscription_restored",
    category: "monetization",
    requiredProperties: ["planId"],
    containsSensitiveContent: false,
  },
  offline_mission_downloaded: {
    name: "offline_mission_downloaded",
    category: "engagement",
    requiredProperties: ["missionId"],
    containsSensitiveContent: false,
  },
  sync_completed: {
    name: "sync_completed",
    category: "reliability",
    requiredProperties: ["processed", "completed", "failed", "conflicts"],
    containsSensitiveContent: false,
  },
  notification_opened: {
    name: "notification_opened",
    category: "engagement",
    requiredProperties: ["reminderType"],
    containsSensitiveContent: false,
  },
};
