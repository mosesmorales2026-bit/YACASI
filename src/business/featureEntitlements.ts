export type EntitledFeature =
  | "core_missions"
  | "placement"
  | "daily_practice"
  | "vocabulary"
  | "ai_conversation"
  | "pronunciation"
  | "offline_download"
  | "advanced_weakness_analysis"
  | "expanded_memory"
  | "priority_support";

export const tierFeatureEntitlements = {
  free: {
    core_missions: true,
    placement: true,
    daily_practice: true,
    vocabulary: true,
    ai_conversation: true,
    pronunciation: true,
    offline_download: true,
    advanced_weakness_analysis: false,
    expanded_memory: false,
    priority_support: false,
  },
  pro: {
    core_missions: true,
    placement: true,
    daily_practice: true,
    vocabulary: true,
    ai_conversation: true,
    pronunciation: true,
    offline_download: true,
    advanced_weakness_analysis: true,
    expanded_memory: true,
    priority_support: true,
  },
} as const;

export function isFeatureEntitled(
  tier: "free" | "pro",
  feature: EntitledFeature
): boolean {
  return tierFeatureEntitlements[tier][feature];
}
