import { DashboardSummary } from "../../domain/progress";
import { achievementCatalog } from "../achievements/achievementCatalog";
import { listAchievementUnlocks } from "../achievements/achievementRepository";
import { getLearnerProfile } from "../profile/profileRepository";
import { getLearnerStreak } from "../progress/learnerStatsRepository";
import { listMissionProgress } from "../progress/progressRepository";

export async function getDashboardSummary(
  learnerId: string
): Promise<DashboardSummary> {
  const [profile, progress, streak, unlocks] = await Promise.all([
    getLearnerProfile(learnerId),
    listMissionProgress(learnerId),
    getLearnerStreak(learnerId),
    listAchievementUnlocks(learnerId),
  ]);

  if (!profile) throw new Error("Learner profile not found.");

  const completed = progress.filter((row) => row.completed);
  const totalXp = completed.reduce((sum, row) => sum + row.xpEarned, 0);
  const averageScore = completed.length
    ? Math.round(completed.reduce((sum, row) => sum + row.score, 0) / completed.length)
    : 0;

  const achievementById = new Map(
    achievementCatalog.map((achievement) => [achievement.id, achievement])
  );

  return {
    learnerId,
    displayName: profile.displayName,
    totalXp,
    currentStreak: streak.currentStreak,
    longestStreak: streak.longestStreak,
    completedMissions: completed.length,
    completionPercent: Math.round((completed.length / 70) * 100),
    averageScore,
    currentMissionSequence: profile.currentMissionSequence,
    subscriptionTier: profile.subscriptionTier,
    recentAchievements: unlocks.slice(0, 5).map((unlock) => ({
      id: unlock.achievementId,
      title: achievementById.get(unlock.achievementId)?.title ?? unlock.achievementId,
      unlockedAt: unlock.unlockedAt,
    })),
    recentMissionIds: completed.slice(0, 5).map((row) => row.missionId),
  };
}
