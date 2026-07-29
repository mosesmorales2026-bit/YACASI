import { SubscriptionTier } from "../domain/product";
export const PRODUCT_VERSION = "1.0.0-alpha.1";
export const CORE_MISSION_COUNT = 70;
export const CORE_UNIT_COUNT = 10;

export const tierEntitlements: Record<SubscriptionTier, {
  missionsPerDay: number | "unlimited";
  aiConversations: number | "unlimited";
  pronunciationCoach: boolean;
  advancedReview: boolean;
  dailyPractice: boolean;
  progressAnalytics: boolean;
  certificates: boolean;
}> = {
  free: { missionsPerDay: 1, aiConversations: 3, pronunciationCoach: false, advancedReview: false, dailyPractice: true, progressAnalytics: false, certificates: false },
  pro: { missionsPerDay: "unlimited", aiConversations: "unlimited", pronunciationCoach: true, advancedReview: true, dailyPractice: true, progressAnalytics: true, certificates: true },
  organization: { missionsPerDay: "unlimited", aiConversations: "unlimited", pronunciationCoach: true, advancedReview: true, dailyPractice: true, progressAnalytics: true, certificates: true },
};
