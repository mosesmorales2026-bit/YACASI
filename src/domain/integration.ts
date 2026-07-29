export type VendorDecisionStatus =
  | "selected"
  | "deferred"
  | "rejected"
  | "requires_contract";

export interface VendorDecision {
  capability: string;
  selectedVendor: string;
  selectedProduct: string;
  status: VendorDecisionStatus;
  rationale: string;
  alternatives: string[];
  productionRequirement: string;
  costBasis: string;
  reviewedAt: string;
}

export interface CostModelAssumptions {
  monthlyActiveLearners: number;
  paidConversionRate: number;
  subscriptionPrice: number;
  conversationSessionsPerLearner: number;
  inputTokensPerConversation: number;
  outputTokensPerConversation: number;
  speechMinutesPerLearner: number;
}

export interface MonthlyCostEstimate {
  fixedPlatformCost: number;
  aiTextCost: number;
  transcriptionCost: number;
  revenueCatCost: number;
  estimatedMonthlyTrackedRevenue: number;
  totalMonthlyOperatingCost: number;
  costPerActiveLearner: number;
}
