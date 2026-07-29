import { useCallback, useEffect, useState } from "react";
import { DashboardSummary } from "../domain/progress";
import { useAuth } from "../providers/AuthProvider";
import { getDashboardSummary } from "../services/dashboard/dashboardRepository";

export function useDashboard() {
  const { learner } = useAuth();
  const [data, setData] = useState<DashboardSummary | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    if (!learner) {
      setData(null);
      setIsLoading(false);
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      setData(await getDashboardSummary(learner.id));
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Unable to load dashboard.");
    } finally {
      setIsLoading(false);
    }
  }, [learner]);

  useEffect(() => {
    refresh();
  }, [refresh]);

  return { data, isLoading, error, refresh };
}
