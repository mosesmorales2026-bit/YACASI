import { SubscriptionTier } from "./product";

export type UsageAction = "mission_start" | "ai_conversation";

export interface DailyUsage {
  learnerId: string;
  usageDate: string;
  missionsStarted: number;
  aiConversationsStarted: number;
}

export interface SubscriptionStatus {
  tier: SubscriptionTier;
  status: "active" | "trialing" | "past_due" | "canceled" | "free";
  provider?: "stripe" | "revenuecat" | "manual";
  currentPeriodEnd?: string;
  cancelAtPeriodEnd?: boolean;
}

export interface AccessDecision {
  allowed: boolean;
  reason:
    | "allowed"
    | "mission_limit_reached"
    | "conversation_limit_reached"
    | "entitlement_required"
    | "subscription_inactive";
  upgradeRecommended: boolean;
}
