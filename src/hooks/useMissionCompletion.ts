import { useCallback, useRef, useState } from "react";
import { useAuth } from "../providers/AuthProvider";
import {
  completeMission,
  MissionCompletionResult,
} from "../services/progress/completeMission";

export interface FinishMissionInput {
  /** Catalog-format mission id, e.g. "001-es" / "019-en" — never the bare
   * scenario.missionIdPrefix ("019"), which would create a second,
   * inconsistent mission_progress row for the same mission. */
  missionId: string;
  xpAwarded: number;
  score?: number;
}

/**
 * Single, shared entry point every mission-completion screen (001-070)
 * should call instead of writing to Supabase progress tables directly.
 * Guards against duplicate in-flight/completed writes for the same
 * mission id, surfaces a real error instead of pretending success, and
 * refreshes the authenticated learner (useAuth()) so currentMissionSequence
 * /totalXp stay in sync everywhere else in the app immediately.
 */
export function useMissionCompletion() {
  const { learner, refreshLearner } = useAuth();
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const settledMissionIds = useRef<Set<string>>(new Set());

  const finishMission = useCallback(
    async (input: FinishMissionInput): Promise<MissionCompletionResult | null> => {
      if (!learner) {
        setError("You need to be signed in for progress to be saved.");
        return null;
      }

      if (settledMissionIds.current.has(input.missionId)) return null;
      settledMissionIds.current.add(input.missionId);
      setIsSaving(true);
      setError(null);

      try {
        const result = await completeMission({
          learnerId: learner.id,
          missionId: input.missionId,
          score: input.score ?? 100,
          xpAwarded: input.xpAwarded,
          completedAt: new Date().toISOString(),
        });
        await refreshLearner();
        return result;
      } catch (cause) {
        // Allow retry — this mission id did not actually complete.
        settledMissionIds.current.delete(input.missionId);
        setError(
          cause instanceof Error ? cause.message : "Could not save mission progress."
        );
        return null;
      } finally {
        setIsSaving(false);
      }
    },
    [learner, refreshLearner]
  );

  return { finishMission, isSaving, error };
}
