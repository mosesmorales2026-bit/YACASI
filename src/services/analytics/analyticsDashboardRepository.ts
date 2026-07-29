import { ProductHealthSummary } from "../../domain/analytics";
import { supabase } from "../supabase/client";

export async function getProductHealthSummary(
  periodStart: string,
  periodEnd: string
): Promise<ProductHealthSummary> {
  const { data, error } = await supabase.rpc(
    "get_product_health_summary",
    {
      p_period_start: periodStart,
      p_period_end: periodEnd,
    }
  );

  if (error) throw error;

  return {
    activeLearners: Number(data.active_learners ?? 0),
    newLearners: Number(data.new_learners ?? 0),
    onboardingCompletionRate: Number(
      data.onboarding_completion_rate ?? 0
    ),
    placementCompletionRate: Number(
      data.placement_completion_rate ?? 0
    ),
    missionStartToCompleteRate: Number(
      data.mission_completion_rate ?? 0
    ),
    dailyPracticeCompletionRate: Number(
      data.daily_practice_completion_rate ?? 0
    ),
    sevenDayRetentionRate: Number(
      data.seven_day_retention_rate ?? 0
    ),
    aiConversationCompletionRate: Number(
      data.ai_conversation_completion_rate ?? 0
    ),
    pronunciationCompletionRate: Number(
      data.pronunciation_completion_rate ?? 0
    ),
    paywallConversionRate: Number(
      data.paywall_conversion_rate ?? 0
    ),
    offlineSyncSuccessRate: Number(
      data.offline_sync_success_rate ?? 0
    ),
  };
}
