export type BillingInterval = "monthly" | "annual";

export type SubscriptionTierId =
  | "free"
  | "pro"
  | "family"
  | "teams";

export interface SubscriptionTier {
  id: SubscriptionTierId;
  name: string;
  launchStatus: "launch" | "deferred";
  monthlyPrice?: number;
  annualPrice?: number;
  seatLimit: number;
  targetCustomer: string;
  valueProposition: string;
  features: string[];
  limits: Record<string, number | boolean | string>;
}

export interface UnitEconomicsInputs {
  monthlyActiveLearners: number;
  paidConversionRate: number;
  monthlyPrice: number;
  annualPlanShare: number;
  annualPrice: number;
  storeFeeRate: number;
  monthlyChurnRate: number;
  variableCostPerActiveLearner: number;
  fixedMonthlyCost: number;
  customerAcquisitionCost: number;
}

export interface UnitEconomicsResult {
  payingSubscribers: number;
  blendedMonthlyRevenuePerSubscriber: number;
  grossMonthlyRevenue: number;
  storeFees: number;
  netRevenue: number;
  variableOperatingCost: number;
  contributionProfit: number;
  contributionMargin: number;
  arpu: number;
  estimatedSubscriberLifetimeMonths: number;
  estimatedLtv: number;
  ltvToCacRatio: number;
  estimatedCacPaybackMonths: number;
  breakEvenPaidSubscribers: number;
}

export interface PricingExperiment {
  id: string;
  hypothesis: string;
  control: string;
  variant: string;
  primaryMetric: string;
  guardrails: string[];
  minimumDurationDays: number;
}
