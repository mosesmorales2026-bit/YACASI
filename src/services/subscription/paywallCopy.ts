import { AccessDecision } from "../../domain/subscription";

export function paywallTitle(decision: AccessDecision): string {
  if (decision.reason === "mission_limit_reached") {
    return "You completed today’s free mission";
  }
  if (decision.reason === "conversation_limit_reached") {
    return "You reached today’s AI conversation limit";
  }
  if (decision.reason === "entitlement_required") {
    return "This feature is available with YACASI Pro";
  }
  if (decision.reason === "subscription_inactive") {
    return "Your subscription needs attention";
  }
  return "Continue with YACASI";
}

export function paywallDescription(decision: AccessDecision): string {
  if (decision.reason === "mission_limit_reached") {
    return "Upgrade to YACASI Pro for unlimited missions and advanced coaching.";
  }
  if (decision.reason === "conversation_limit_reached") {
    return "Upgrade to continue practicing with unlimited AI conversations.";
  }
  if (decision.reason === "entitlement_required") {
    return "Unlock pronunciation coaching, advanced reviews, analytics, and certificates.";
  }
  if (decision.reason === "subscription_inactive") {
    return "Update your subscription to restore access to premium features.";
  }
  return "Choose the plan that best supports your learning goals.";
}
