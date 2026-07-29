import { SubscriptionStatus } from "../../domain/subscription";
import { SubscriptionTier } from "../../domain/product";
import { supabase } from "../supabase/client";

interface SubscriptionRow {
  learner_id: string;
  tier: SubscriptionTier;
  status: SubscriptionStatus["status"];
  provider: SubscriptionStatus["provider"] | null;
  current_period_end: string | null;
  cancel_at_period_end: boolean;
}

export async function getSubscriptionStatus(
  learnerId: string
): Promise<SubscriptionStatus> {
  const { data, error } = await supabase
    .from("subscriptions")
    .select("*")
    .eq("learner_id", learnerId)
    .maybeSingle<SubscriptionRow>();

  if (error) throw error;

  if (!data) {
    return {
      tier: "free",
      status: "free",
    };
  }

  return {
    tier: data.tier,
    status: data.status,
    provider: data.provider ?? undefined,
    currentPeriodEnd: data.current_period_end ?? undefined,
    cancelAtPeriodEnd: data.cancel_at_period_end,
  };
}

export async function setManualSubscription(
  learnerId: string,
  tier: SubscriptionTier,
  status: SubscriptionStatus["status"] = "active"
): Promise<void> {
  const { error } = await supabase
    .from("subscriptions")
    .upsert(
      {
        learner_id: learnerId,
        tier,
        status,
        provider: "manual",
        updated_at: new Date().toISOString(),
      },
      { onConflict: "learner_id" }
    );

  if (error) throw error;
}
