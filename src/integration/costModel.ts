import {
  CostModelAssumptions,
  MonthlyCostEstimate,
} from "../domain/integration";

export const july2026UnitCosts = {
  supabaseProMonthly: 25,
  expoStarterMonthly: 19,
  appleDeveloperAnnual: 99,
  textInputPerMillionTokens: 0.75,
  textOutputPerMillionTokens: 4.5,
  transcriptionPerMinute: 0.0045,
  revenueCatFreeMtrThreshold: 2500,
  revenueCatRate: 0.01,
} as const;

export function estimateMonthlyCost(
  assumptions: CostModelAssumptions
): MonthlyCostEstimate {
  const annualFeesMonthly =
    july2026UnitCosts.appleDeveloperAnnual / 12;

  const fixedPlatformCost =
    july2026UnitCosts.supabaseProMonthly +
    july2026UnitCosts.expoStarterMonthly +
    annualFeesMonthly;

  const aiTextCost =
    assumptions.monthlyActiveLearners *
    assumptions.conversationSessionsPerLearner *
    (
      assumptions.inputTokensPerConversation /
        1_000_000 *
        july2026UnitCosts.textInputPerMillionTokens +
      assumptions.outputTokensPerConversation /
        1_000_000 *
        july2026UnitCosts.textOutputPerMillionTokens
    );

  const transcriptionCost =
    assumptions.monthlyActiveLearners *
    assumptions.speechMinutesPerLearner *
    july2026UnitCosts.transcriptionPerMinute;

  const estimatedMonthlyTrackedRevenue =
    assumptions.monthlyActiveLearners *
    assumptions.paidConversionRate *
    assumptions.subscriptionPrice;

  const revenueCatCost =
    estimatedMonthlyTrackedRevenue >
    july2026UnitCosts.revenueCatFreeMtrThreshold
      ? estimatedMonthlyTrackedRevenue *
        july2026UnitCosts.revenueCatRate
      : 0;

  const totalMonthlyOperatingCost =
    fixedPlatformCost +
    aiTextCost +
    transcriptionCost +
    revenueCatCost;

  return {
    fixedPlatformCost,
    aiTextCost,
    transcriptionCost,
    revenueCatCost,
    estimatedMonthlyTrackedRevenue,
    totalMonthlyOperatingCost,
    costPerActiveLearner:
      assumptions.monthlyActiveLearners > 0
        ? totalMonthlyOperatingCost /
          assumptions.monthlyActiveLearners
        : 0,
  };
}
