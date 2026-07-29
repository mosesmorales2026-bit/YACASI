import { SubscriptionTier } from "../../domain/product";
import { tierEntitlements } from "../../config/productConfig";
export type Entitlement = "pronunciationCoach" | "advancedReview" | "dailyPractice" | "progressAnalytics" | "certificates";
export const hasEntitlement = (tier: SubscriptionTier, entitlement: Entitlement) => Boolean(tierEntitlements[tier][entitlement]);
export const canStartMission = (tier: SubscriptionTier, used: number) => tierEntitlements[tier].missionsPerDay === "unlimited" || used < tierEntitlements[tier].missionsPerDay;
export const canStartAiConversation = (tier: SubscriptionTier, used: number) => tierEntitlements[tier].aiConversations === "unlimited" || used < tierEntitlements[tier].aiConversations;
