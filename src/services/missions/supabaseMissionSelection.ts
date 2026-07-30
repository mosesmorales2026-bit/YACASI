import { CatalogMission, missionCatalog } from "../../data/missions/catalog";

export type MissionRecommendation = {
  mission: CatalogMission;
  reason: string;
  unlocked: boolean;
  alreadyCompleted: boolean;
};

export function isMissionUnlockedFromProgress(
  mission: CatalogMission,
  completedIds: Set<string>
): boolean {
  if (mission.status !== "available" || !mission.interactive) return false;
  return mission.prerequisiteMissionIds.every((id) => completedIds.has(id));
}

/**
 * Backend-driven replacement for src/services/missions/adaptiveMissionSelection.ts's
 * recommendMissions(). Unlock gating (prerequisite chain + completed-mission
 * set) is preserved exactly; the per-skill scoring nuance is dropped because
 * skill/mastery tracking has no Supabase table backing it (see
 * docs/PHASE2_SUPABASE_PROGRESSION_REPORT.md for the scoping rationale) —
 * recommendation priority is unlocked-first, then the learner's real
 * placement-derived currentMissionSequence, then not-yet-completed, then
 * catalog sequence.
 */
export function recommendMissionsFromProgress(
  language: "en" | "es",
  completedMissionIds: string[],
  currentMissionSequence: number
): MissionRecommendation[] {
  const completed = new Set(completedMissionIds);
  if (completed.has("001")) completed.add(`001-${language}`);

  return missionCatalog
    .filter((mission) => mission.language === language)
    .map((mission) => {
      const unlocked = isMissionUnlockedFromProgress(mission, completed);
      const alreadyCompleted = completed.has(mission.id);

      let score = unlocked ? 20 : -1000;
      if (!alreadyCompleted) {
        score += mission.sequence === currentMissionSequence ? 60 : 25;
      } else {
        score -= 10;
      }

      return {
        mission,
        unlocked,
        alreadyCompleted,
        reason: alreadyCompleted
          ? "Useful repeat practice"
          : mission.sequence === currentMissionSequence
            ? "Recommended from your placement result"
            : "Continue your journey",
        score,
      };
    })
    .sort((a, b) => {
      if (a.unlocked !== b.unlocked) return a.unlocked ? -1 : 1;
      if (a.unlocked && b.unlocked && a.score !== b.score) return b.score - a.score;
      return a.mission.sequence - b.mission.sequence;
    })
    .map(({ mission, unlocked, alreadyCompleted, reason }) => ({
      mission,
      unlocked,
      alreadyCompleted,
      reason,
    }));
}
