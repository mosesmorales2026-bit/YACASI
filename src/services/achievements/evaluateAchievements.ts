import { AchievementDefinition, achievementCatalog } from "./achievementCatalog";
export interface AchievementSnapshot { completedMissions: number; streakDays: number; totalXp: number; completedUnits: string[]; }
export function evaluateAchievements(snapshot: AchievementSnapshot, alreadyUnlocked: string[] = []): AchievementDefinition[] {
  const unlocked = new Set(alreadyUnlocked);
  return achievementCatalog.filter((a) => {
    if (unlocked.has(a.id)) return false;
    if (a.rule.type === "missions_completed") return snapshot.completedMissions >= a.rule.threshold;
    if (a.rule.type === "streak_days") return snapshot.streakDays >= a.rule.threshold;
    if (a.rule.type === "xp") return snapshot.totalXp >= a.rule.threshold;
    return snapshot.completedUnits.includes(a.rule.unit);
  });
}
