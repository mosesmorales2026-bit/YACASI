import { SubscriptionTier } from "../domain/businessModel";

export const subscriptionTiers: SubscriptionTier[] = [
  {
    id: "free",
    name: "YACASI Free",
    launchStatus: "launch",
    seatLimit: 1,
    targetCustomer:
      "Learners evaluating YACASI or building a light daily habit.",
    valueProposition:
      "A useful language-learning product, not a crippled demo.",
    features: [
      "Full onboarding and placement test",
      "Core structured missions",
      "Daily practice",
      "Vocabulary review",
      "Progress, XP, and streaks",
      "Limited AI conversations",
      "Limited pronunciation practice",
      "Three offline mission downloads",
    ],
    limits: {
      aiConversationSessionsPerDay: 1,
      pronunciationMinutesPerDay: 3,
      offlineMissionDownloads: 3,
      dailyPracticePlans: 1,
      ads: false,
    },
  },
  {
    id: "pro",
    name: "YACASI Pro",
    launchStatus: "launch",
    monthlyPrice: 9.99,
    annualPrice: 69.99,
    seatLimit: 1,
    targetCustomer:
      "Committed learners who want frequent speaking and personalized practice.",
    valueProposition:
      "More speaking, stronger personalization, and complete offline access.",
    features: [
      "Everything in Free",
      "Ten AI conversation sessions per day",
      "Twenty pronunciation minutes per day",
      "All missions available offline",
      "Advanced weakness analysis",
      "Expanded conversation memory",
      "Priority support",
      "No advertising",
    ],
    limits: {
      aiConversationSessionsPerDay: 10,
      pronunciationMinutesPerDay: 20,
      offlineMissionDownloads: 70,
      dailyPracticePlans: 3,
      ads: false,
    },
  },
  {
    id: "family",
    name: "YACASI Family",
    launchStatus: "deferred",
    monthlyPrice: 16.99,
    annualPrice: 119.99,
    seatLimit: 6,
    targetCustomer:
      "Households with multiple independent learners.",
    valueProposition:
      "Separate progress and privacy for each learner under one subscription.",
    features: [
      "Up to six independent Pro learner profiles",
      "Individual progress and recommendations",
      "Family subscription management",
    ],
    limits: {
      independentProfiles: 6,
      sharedLearningHistory: false,
    },
  },
  {
    id: "teams",
    name: "YACASI Teams",
    launchStatus: "deferred",
    monthlyPrice: 8,
    seatLimit: 1000,
    targetCustomer:
      "Employers that need practical English or Spanish development.",
    valueProposition:
      "Role-based language training with participation and progress reporting.",
    features: [
      "Pro access per assigned learner",
      "Administrative roster management",
      "Cohort reporting",
      "Role-based mission assignments",
      "Invoice billing",
    ],
    limits: {
      minimumSeats: 25,
      pricePerSeatPerMonth: 8,
      annualContract: true,
    },
  },
];

export const launchTierIds = ["free", "pro"] as const;
