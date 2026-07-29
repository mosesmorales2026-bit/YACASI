export const launchPricingRules = {
  currency: "USD",
  proMonthly: 9.99,
  proAnnual: 69.99,
  annualSavingsPercent: 42,
  defaultPaywallSelection: "annual",
  trial: {
    enabled: true,
    durationDays: 7,
    eligibleProducts: ["pro_annual"],
    requirePaymentMethod: true,
  },
  introductoryOffer: {
    enabled: false,
    rationale:
      "Do not stack a launch discount on top of a 42% annual discount until conversion data exists.",
  },
  lifetimePlan: {
    enabled: false,
    rationale:
      "Lifetime pricing creates an open-ended AI and speech cost obligation and should not be offered.",
  },
  discountPolicy: {
    maximumPublicDiscountPercent: 30,
    maximumDurationDays: 14,
    allowedReasons: [
      "win_back",
      "student_verification",
      "partner_campaign",
      "service_recovery",
    ],
    permanentCouponCodesAllowed: false,
  },
} as const;
