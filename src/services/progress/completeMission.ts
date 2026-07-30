import { achievementCatalog } from "../achievements/achievementCatalog";
import { listAchievementUnlocks, unlockAchievements } from "../achievements/achievementRepository";
import { evaluateAchievements } from "../achievements/evaluateAchievements";
import { getLearnerProfile, updateLearnerProfile } from "../profile/profileRepository";
import { MissionCompletionInput } from "../../domain/progress";
import { listMissionProgress, recordMissionCompletion } from "./progressRepository";
import { getLearnerStreak, saveLearnerStreak } from "./learnerStatsRepository";
import { updateStreak } from "./streakEngine";

function completedUnitsFromMissionCount(completedMissionIds: string[]): string[] {
  const completed = new Set(completedMissionIds.map((id) => Number.parseInt(id.slice(0, 3), 10)));
  const units: [string, number, number][] = [
    ["First Conversations", 1, 6],
    ["Food & Service", 7, 12],
    ["Shopping & Money", 13, 18],
    ["Directions & Transportation", 19, 24],
    ["Daily Life & People", 25, 30],
    ["Work, Appointments & Travel", 31, 35],
    ["Banking", 36, 40],
    ["Home & Apartment", 41, 45],
    ["Friends & Social Life", 46, 50],
    ["Emergencies", 51, 55],
    ["Government & DMV", 56, 60],
    ["Parenting & School", 61, 65],
    ["Advanced Conversations", 66, 70],
  ];

  return units
    .filter(([, start, end]) => {
      for (let mission = start; mission <= end; mission += 1) {
        if (!completed.has(mission)) return false;
      }
      return true;
    })
    .map(([unit]) => unit);
}

export interface MissionCompletionResult {
  progress: Awaited<ReturnType<typeof recordMissionCompletion>>;
  totalXp: number;
  currentStreak: number;
  newAchievementIds: string[];
}

export async function completeMission(
  input: MissionCompletionInput
): Promise<MissionCompletionResult> {
  const profile = await getLearnerProfile(input.learnerId);
  if (!profile) throw new Error("Learner profile not found.");

  const progress = await recordMissionCompletion(input);
  const allProgress = await listMissionProgress(input.learnerId);
  const completed = allProgress.filter((row) => row.completed);

  const totalXp = completed.reduce((sum, row) => sum + row.xpEarned, 0);
  const highestMission = completed.reduce(
    (max, row) => Math.max(max, Number.parseInt(row.missionId.slice(0, 3), 10)),
    0
  );
  const nextMissionSequence = Math.min(70, Math.max(profile.currentMissionSequence, highestMission + 1));

  const currentStreak = await getLearnerStreak(input.learnerId);
  const updatedStreak = updateStreak(
    currentStreak,
    input.completedAt ?? new Date().toISOString()
  );
  await saveLearnerStreak(input.learnerId, updatedStreak);

  const unlocked = await listAchievementUnlocks(input.learnerId);
  const completedUnits = completedUnitsFromMissionCount(
    completed.map((row) => row.missionId)
  );
  const newAchievements = evaluateAchievements(
    {
      completedMissions: completed.length,
      streakDays: updatedStreak.currentStreak,
      totalXp,
      completedUnits,
    },
    unlocked.map((item) => item.achievementId)
  );

  await unlockAchievements(
    input.learnerId,
    newAchievements.map((achievement) => achievement.id)
  );

  await updateLearnerProfile(input.learnerId, {
    currentMissionSequence: nextMissionSequence,
  });

  return {
    progress,
    totalXp,
    currentStreak: updatedStreak.currentStreak,
    newAchievementIds: newAchievements.map((achievement) => achievement.id),
  };
}
