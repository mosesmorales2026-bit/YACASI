import { CatalogMission, missionCatalog } from "../../data/missions/catalog";
import { LearnerProfile } from "../learner/types";

export type MissionRecommendation = {
  mission: CatalogMission;
  score: number;
  reason: string;
  unlocked: boolean;
};

function completedForLanguage(
  profile: LearnerProfile,
  language: "en" | "es"
): string[] {
  // Older Alpha profiles stored "001"; newer catalog IDs store "001-es"/"001-en".
  const completed = new Set(profile.missionsCompleted);
  if (completed.has("001")) completed.add(`001-${language}`);
  return Array.from(completed);
}

export function isMissionUnlocked(
  mission: CatalogMission,
  profile: LearnerProfile
) {
  if (mission.status !== "available" || !mission.interactive) return false;

  const completed = completedForLanguage(profile, mission.language);
  return mission.prerequisiteMissionIds.every((id) => completed.includes(id));
}

export function recommendMissions(
  profile: LearnerProfile,
  language: "en" | "es"
): MissionRecommendation[] {
  const completed = completedForLanguage(profile, language);
  const skillMap = new Map(profile.skills.map((skill) => [skill.skill, skill]));

  return missionCatalog
    .filter((mission) => mission.language === language)
    .map((mission) => {
      const unlocked = isMissionUnlocked(mission, profile);
      const alreadyCompleted = completed.includes(mission.id);

      let score = unlocked ? 20 : -1000;
      const reasons: string[] = [];

      if (!alreadyCompleted) {
        score += 25;
        reasons.push("New mission");
      } else {
        score -= 10;
        reasons.push("Useful repeat practice");
      }

      for (const focus of mission.skillFocus) {
        const skill = skillMap.get(focus as any);
        if (!skill || skill.status === "new") {
          score += 12;
          reasons.push(`Build ${focus.replace(/_/g, " ")}`);
        } else {
          score += Math.max(0, 100 - skill.confidenceScore) / 5;
          if (skill.practiceSignals > 0) {
            score += 15;
            reasons.push(`Needs more ${focus.replace(/_/g, " ")} practice`);
          }
        }
      }

      return {
        mission,
        score,
        unlocked,
        reason: reasons.slice(0, 2).join(" · ") || "Continue your journey",
      };
    })
    .sort((a, b) => {
      if (a.unlocked !== b.unlocked) return a.unlocked ? -1 : 1;
      if (a.unlocked && b.unlocked && a.score !== b.score) {
        return b.score - a.score;
      }
      return a.mission.sequence - b.mission.sequence;
    });
}
