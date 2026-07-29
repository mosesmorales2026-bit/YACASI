export const referralProgram = {
  launchStatus: "deferred",
  rationale:
    "Referral rewards should not launch until fraud controls, retention, and paid conversion are understood.",
  proposedMechanic: {
    referrerReward:
      "Seven Pro days after the referred learner completes a paid billing cycle.",
    referredLearnerReward:
      "Seven additional trial days.",
    maximumRewardsPerYear: 12,
  },
  requiredControls: [
    "Verified payment",
    "No self-referrals",
    "Device and payment-method fraud checks",
    "Reward reversal after refund or chargeback",
    "Rate limits and manual review",
  ],
} as const;

export const affiliateProgram = {
  launchStatus: "deferred",
  proposedCommission:
    "20% of net subscription revenue for the first 12 paid months.",
  requiredControls: [
    "Signed terms",
    "Attribution window",
    "Refund and chargeback reversal",
    "Prohibited traffic and brand-bidding rules",
    "Tax documentation",
  ],
} as const;
