import {
  UnitEconomicsInputs,
  UnitEconomicsResult,
} from "../domain/businessModel";

export function calculateUnitEconomics(
  inputs: UnitEconomicsInputs
): UnitEconomicsResult {
  const payingSubscribers =
    inputs.monthlyActiveLearners *
    inputs.paidConversionRate;

  const monthlyAnnualEquivalent =
    inputs.annualPrice / 12;

  const blendedMonthlyRevenuePerSubscriber =
    inputs.monthlyPrice *
      (1 - inputs.annualPlanShare) +
    monthlyAnnualEquivalent *
      inputs.annualPlanShare;

  const grossMonthlyRevenue =
    payingSubscribers *
    blendedMonthlyRevenuePerSubscriber;

  const storeFees =
    grossMonthlyRevenue * inputs.storeFeeRate;

  const netRevenue =
    grossMonthlyRevenue - storeFees;

  const variableOperatingCost =
    inputs.monthlyActiveLearners *
    inputs.variableCostPerActiveLearner;

  const contributionProfit =
    netRevenue -
    variableOperatingCost -
    inputs.fixedMonthlyCost;

  const contributionMargin =
    netRevenue > 0
      ? contributionProfit / netRevenue
      : 0;

  const arpu =
    inputs.monthlyActiveLearners > 0
      ? netRevenue / inputs.monthlyActiveLearners
      : 0;

  const estimatedSubscriberLifetimeMonths =
    inputs.monthlyChurnRate > 0
      ? 1 / inputs.monthlyChurnRate
      : 0;

  const variableCostPerPaidSubscriber =
    inputs.paidConversionRate > 0
      ? inputs.variableCostPerActiveLearner /
        inputs.paidConversionRate
      : 0;

  const monthlyContributionPerSubscriber =
    blendedMonthlyRevenuePerSubscriber *
      (1 - inputs.storeFeeRate) -
    variableCostPerPaidSubscriber;

  const estimatedLtv =
    Math.max(0, monthlyContributionPerSubscriber) *
    estimatedSubscriberLifetimeMonths;

  const ltvToCacRatio =
    inputs.customerAcquisitionCost > 0
      ? estimatedLtv /
        inputs.customerAcquisitionCost
      : 0;

  const estimatedCacPaybackMonths =
    monthlyContributionPerSubscriber > 0
      ? inputs.customerAcquisitionCost /
        monthlyContributionPerSubscriber
      : Number.POSITIVE_INFINITY;

  const breakEvenPaidSubscribers =
    monthlyContributionPerSubscriber > 0
      ? inputs.fixedMonthlyCost /
        monthlyContributionPerSubscriber
      : Number.POSITIVE_INFINITY;

  return {
    payingSubscribers,
    blendedMonthlyRevenuePerSubscriber,
    grossMonthlyRevenue,
    storeFees,
    netRevenue,
    variableOperatingCost,
    contributionProfit,
    contributionMargin,
    arpu,
    estimatedSubscriberLifetimeMonths,
    estimatedLtv,
    ltvToCacRatio,
    estimatedCacPaybackMonths,
    breakEvenPaidSubscribers,
  };
}
