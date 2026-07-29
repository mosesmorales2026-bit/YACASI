import { useCallback, useEffect, useState } from "react";
import { DailyUsage, SubscriptionStatus } from "../domain/subscription";
import { useAuth } from "../providers/AuthProvider";
import { getSubscriptionStatus } from "../services/subscription/subscriptionRepository";
import { getDailyUsage } from "../services/subscription/usageRepository";

export function useSubscription() {
  const { learner } = useAuth();
  const [subscription, setSubscription] = useState<SubscriptionStatus | null>(null);
  const [usage, setUsage] = useState<DailyUsage | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    if (!learner) {
      setSubscription(null);
      setUsage(null);
      setIsLoading(false);
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const [nextSubscription, nextUsage] = await Promise.all([
        getSubscriptionStatus(learner.id),
        getDailyUsage(learner.id),
      ]);
      setSubscription(nextSubscription);
      setUsage(nextUsage);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Unable to load subscription.");
    } finally {
      setIsLoading(false);
    }
  }, [learner]);

  useEffect(() => {
    refresh();
  }, [refresh]);

  return {
    subscription,
    usage,
    isLoading,
    error,
    refresh,
  };
}
