import { AccessDecision } from "../../domain/subscription";
import { getSubscriptionStatus } from "./subscriptionRepository";
import { evaluateConversationAccess, evaluateMissionAccess } from "./accessGuard";
import { getDailyUsage, incrementDailyUsage } from "./usageRepository";

export async function requestMissionStart(
  learnerId: string
): Promise<AccessDecision> {
  const [subscription, usage] = await Promise.all([
    getSubscriptionStatus(learnerId),
    getDailyUsage(learnerId),
  ]);

  const decision = evaluateMissionAccess(subscription, usage);
  if (decision.allowed) {
    await incrementDailyUsage(learnerId, "mission_start");
  }
  return decision;
}

export async function requestAiConversationStart(
  learnerId: string
): Promise<AccessDecision> {
  const [subscription, usage] = await Promise.all([
    getSubscriptionStatus(learnerId),
    getDailyUsage(learnerId),
  ]);

  const decision = evaluateConversationAccess(subscription, usage);
  if (decision.allowed) {
    await incrementDailyUsage(learnerId, "ai_conversation");
  }
  return decision;
}
