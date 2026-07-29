import { PricingExperiment } from "../domain/businessModel";

export const pricingExperiments: PricingExperiment[] = [
  {
    id: "PX-001",
    hypothesis:
      "Showing annual savings in dollars increases annual-plan selection without lowering checkout completion.",
    control: "Save 42%",
    variant: "Save $49.89 per year",
    primaryMetric: "annual_plan_selection_rate",
    guardrails: [
      "checkout_completion_rate",
      "refund_rate",
    ],
    minimumDurationDays: 14,
  },
  {
    id: "PX-002",
    hypothesis:
      "A seven-day annual trial increases paid conversion more than a no-trial annual offer.",
    control: "No trial",
    variant: "Seven-day annual trial",
    primaryMetric: "day_21_paid_conversion",
    guardrails: [
      "trial_cancellation_rate",
      "refund_rate",
      "support_contact_rate",
    ],
    minimumDurationDays: 28,
  },
  {
    id: "PX-003",
    hypothesis:
      "A usage-triggered paywall converts better than a calendar-triggered paywall.",
    control: "Paywall after day three",
    variant:
      "Paywall after free AI or pronunciation limit is reached",
    primaryMetric: "paywall_to_purchase_rate",
    guardrails: [
      "day_7_retention",
      "session_abandonment_rate",
    ],
    minimumDurationDays: 21,
  },
];
