import { AnalyticsConsent } from "../../domain/analytics";
import { supabase } from "../supabase/client";

export function defaultAnalyticsConsent(
  learnerId: string
): AnalyticsConsent {
  return {
    learnerId,
    productAnalyticsEnabled: true,
    learningAnalyticsEnabled: true,
    personalizationEnabled: true,
  };
}

export async function getAnalyticsConsent(
  learnerId: string
): Promise<AnalyticsConsent> {
  const { data, error } = await supabase
    .from("analytics_consent")
    .select("*")
    .eq("learner_id", learnerId)
    .maybeSingle();

  if (error) throw error;

  if (!data) return defaultAnalyticsConsent(learnerId);

  return {
    learnerId: data.learner_id,
    productAnalyticsEnabled:
      data.product_analytics_enabled,
    learningAnalyticsEnabled:
      data.learning_analytics_enabled,
    personalizationEnabled:
      data.personalization_enabled,
    updatedAt: data.updated_at,
  };
}

export async function saveAnalyticsConsent(
  consent: AnalyticsConsent
): Promise<AnalyticsConsent> {
  const { data, error } = await supabase
    .from("analytics_consent")
    .upsert(
      {
        learner_id: consent.learnerId,
        product_analytics_enabled:
          consent.productAnalyticsEnabled,
        learning_analytics_enabled:
          consent.learningAnalyticsEnabled,
        personalization_enabled:
          consent.personalizationEnabled,
        updated_at: new Date().toISOString(),
      },
      { onConflict: "learner_id" }
    )
    .select("*")
    .single();

  if (error) throw error;

  return {
    learnerId: data.learner_id,
    productAnalyticsEnabled:
      data.product_analytics_enabled,
    learningAnalyticsEnabled:
      data.learning_analytics_enabled,
    personalizationEnabled:
      data.personalization_enabled,
    updatedAt: data.updated_at,
  };
}
