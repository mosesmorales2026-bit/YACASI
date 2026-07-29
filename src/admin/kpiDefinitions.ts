export const adminKpiDefinitions = {
  dau: {
    name: "Daily Active Learners",
    definition:
      "Distinct authenticated learners with a qualifying learning event on the snapshot date.",
  },
  mau: {
    name: "Monthly Active Learners",
    definition:
      "Distinct authenticated learners with a qualifying learning event in the rolling 30-day window.",
  },
  activatedLearners: {
    name: "Activated Learners",
    definition:
      "Learners who completed onboarding and at least one mission.",
  },
  freeToPaidConversionRate: {
    name: "Free-to-Paid Conversion",
    definition:
      "Paid subscribers divided by eligible active free learners plus paid subscribers.",
  },
  monthlyRecurringRevenue: {
    name: "Monthly Recurring Revenue",
    definition:
      "Monthly-equivalent subscription revenue before store fees, refunds, taxes, and operating costs.",
  },
  paidMonthlyChurnRate: {
    name: "Paid Monthly Churn",
    definition:
      "Paid subscriptions lost during the month divided by paid subscriptions active at the beginning of the month.",
  },
  missionCompletionRate: {
    name: "Mission Completion Rate",
    definition:
      "Mission completions divided by mission starts.",
  },
  crashFreeSessionRate: {
    name: "Crash-Free Session Rate",
    definition:
      "Sessions without a recorded fatal crash divided by all tracked sessions.",
  },
} as const;
