import { useCallback, useState } from "react";
import { useAuth } from "../providers/AuthProvider";
import { listMissionProgress } from "../services/progress/progressRepository";

export interface MissionProgressState {
  completedMissionIds: string[];
  totalXp: number;
  isLoading: boolean;
  error: string | null;
  refresh: () => Promise<void>;
}

/**
 * Shared Supabase read for "which missions has this learner completed" —
 * the authoritative source for mission unlock/progress display. Does not
 * auto-fetch on mount; callers should drive `refresh()` from
 * useFocusEffect so returning to a progression screen after completing a
 * mission (elsewhere in the navigation stack) always shows fresh data.
 */
export function useMissionProgress(): MissionProgressState {
  const { learner } = useAuth();
  const [completedMissionIds, setCompletedMissionIds] = useState<string[]>([]);
  const [totalXp, setTotalXp] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    if (!learner) {
      setCompletedMissionIds([]);
      setTotalXp(0);
      setIsLoading(false);
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const progress = await listMissionProgress(learner.id);
      const completed = progress.filter((row) => row.completed);
      setCompletedMissionIds(completed.map((row) => row.missionId));
      setTotalXp(completed.reduce((sum, row) => sum + row.xpEarned, 0));
    } catch (cause) {
      setError(
        cause instanceof Error ? cause.message : "Unable to load mission progress."
      );
    } finally {
      setIsLoading(false);
    }
  }, [learner]);

  return { completedMissionIds, totalXp, isLoading, error, refresh };
}
