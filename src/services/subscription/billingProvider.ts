import { SubscriptionTier } from "../../domain/product";

export type BillingInterval = "monthly" | "annual";

export interface PurchaseResult {
  success: boolean;
  tier: SubscriptionTier;
  interval?: BillingInterval;
  customerId?: string;
  subscriptionId?: string;
}

export interface BillingProvider {
  purchase(
    learnerId: string,
    tier: Exclude<SubscriptionTier, "free">,
    interval: BillingInterval
  ): Promise<PurchaseResult>;
  restorePurchases(learnerId: string): Promise<PurchaseResult | null>;
  openCustomerPortal(learnerId: string): Promise<void>;
}
