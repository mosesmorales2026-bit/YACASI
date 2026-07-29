import { AccessDecision, DailyUsage, SubscriptionStatus } from "../../domain/subscription";
import { Entitlement, canStartAiConversation, canStartMission, hasEntitlement } from "./entitlements";

function active(status: SubscriptionStatus): boolean {
  return status.status === "active" || status.status === "trialing" || status.status === "free";
}

export function evaluateMissionAccess(
  subscription: SubscriptionStatus,
  usage: DailyUsage
): AccessDecision {
  if (!active(subscription)) {
    return {
      allowed: false,
      reason: "subscription_inactive",
      upgradeRecommended: true,
    };
  }

  if (!canStartMission(subscription.tier, usage.missionsStarted)) {
    return {
      allowed: false,
      reason: "mission_limit_reached",
      upgradeRecommended: true,
    };
  }

  return {
    allowed: true,
    reason: "allowed",
    upgradeRecommended: false,
  };
}

export function evaluateConversationAccess(
  subscription: SubscriptionStatus,
  usage: DailyUsage
): AccessDecision {
  if (!active(subscription)) {
    return {
      allowed: false,
      reason: "subscription_inactive",
      upgradeRecommended: true,
    };
  }

  if (!canStartAiConversation(subscription.tier, usage.aiConversationsStarted)) {
    return {
      allowed: false,
      reason: "conversation_limit_reached",
      upgradeRecommended: true,
    };
  }

  return {
    allowed: true,
    reason: "allowed",
    upgradeRecommended: false,
  };
}

export function evaluateEntitlementAccess(
  subscription: SubscriptionStatus,
  entitlement: Entitlement
): AccessDecision {
  if (!active(subscription)) {
    return {
      allowed: false,
      reason: "subscription_inactive",
      upgradeRecommended: true,
    };
  }

  if (!hasEntitlement(subscription.tier, entitlement)) {
    return {
      allowed: false,
      reason: "entitlement_required",
      upgradeRecommended: true,
    };
  }

  return {
    allowed: true,
    reason: "allowed",
    upgradeRecommended: false,
  };
}
