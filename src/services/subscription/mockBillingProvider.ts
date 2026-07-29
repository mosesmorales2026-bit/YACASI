import { BillingProvider } from "./billingProvider";
import { setManualSubscription } from "./subscriptionRepository";

export const mockBillingProvider: BillingProvider = {
  async purchase(learnerId, tier, interval) {
    await setManualSubscription(learnerId, tier, "active");
    return {
      success: true,
      tier,
      interval,
      customerId: `mock_customer_${learnerId}`,
      subscriptionId: `mock_subscription_${Date.now()}`,
    };
  },

  async restorePurchases() {
    return null;
  },

  async openCustomerPortal() {
    return;
  },
};
