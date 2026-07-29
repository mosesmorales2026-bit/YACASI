import { SubscriptionTier } from "../domain/product";

export interface SubscriptionPlan {
  id: SubscriptionTier;
  name: string;
  monthlyPriceUsd: number;
  annualPriceUsd: number;
  badge?: string;
  description: string;
  features: string[];
}

export const subscriptionPlans: SubscriptionPlan[] = [
  {
    id: "free",
    name: "Free",
    monthlyPriceUsd: 0,
    annualPriceUsd: 0,
    description: "Build a daily learning habit.",
    features: [
      "1 mission per day",
      "3 AI conversations per day",
      "Daily practice",
      "Basic mission review",
    ],
  },
  {
    id: "pro",
    name: "YACASI Pro",
    monthlyPriceUsd: 14.99,
    annualPriceUsd: 119.99,
    badge: "Best value",
    description: "Unlimited practice with advanced coaching.",
    features: [
      "Unlimited missions",
      "Unlimited AI conversations",
      "Pronunciation coach",
      "Advanced grammar review",
      "Progress analytics",
      "Certificates",
    ],
  },
  {
    id: "organization",
    name: "YACASI Organizations",
    monthlyPriceUsd: 0,
    annualPriceUsd: 0,
    description: "Managed access for schools, companies, and programs.",
    features: [
      "Organization-managed seats",
      "Learner analytics",
      "Admin reporting",
      "Shared curriculum controls",
      "Certificates",
    ],
  },
];

export function getSubscriptionPlan(
  tier: SubscriptionTier
): SubscriptionPlan {
  const plan = subscriptionPlans.find((item) => item.id === tier);
  if (!plan) throw new Error(`Unknown subscription tier: ${tier}`);
  return plan;
}
