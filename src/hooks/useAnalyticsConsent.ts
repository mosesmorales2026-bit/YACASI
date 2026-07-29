import { useCallback, useEffect, useState } from "react";
import { AnalyticsConsent } from "../domain/analytics";
import { useAuth } from "../providers/AuthProvider";
import {
  getAnalyticsConsent,
  saveAnalyticsConsent,
} from "../services/analytics/analyticsConsentRepository";

export function useAnalyticsConsent() {
  const { learner } = useAuth();
  const [consent, setConsent] =
    useState<AnalyticsConsent | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const refresh = useCallback(async () => {
    if (!learner) {
      setConsent(null);
      setIsLoading(false);
      return;
    }

    setIsLoading(true);
    try {
      setConsent(
        await getAnalyticsConsent(learner.id)
      );
    } finally {
      setIsLoading(false);
    }
  }, [learner]);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const save = useCallback(
    async (next: AnalyticsConsent) => {
      setIsLoading(true);
      try {
        const saved =
          await saveAnalyticsConsent(next);
        setConsent(saved);
        return saved;
      } finally {
        setIsLoading(false);
      }
    },
    []
  );

  return {
    consent,
    isLoading,
    refresh,
    save,
  };
}
