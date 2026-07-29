import { Entitlement } from "./entitlements";
import { evaluateEntitlementAccess } from "./accessGuard";
import { getSubscriptionStatus } from "./subscriptionRepository";

export async function requireEntitlement(
  learnerId: string,
  entitlement: Entitlement
) {
  const subscription = await getSubscriptionStatus(learnerId);
  return evaluateEntitlementAccess(subscription, entitlement);
}
