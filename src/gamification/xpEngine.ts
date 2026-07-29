import {
  LearnerLevel,
  XpLedgerEntry,
} from "../domain/gamification";

export const xpAwards = {
  missionCompleted: 20,
  reviewCompleted: 5,
  conversationCompleted: 15,
  pronunciationSessionCompleted: 10,
  dailyPlanCompleted: 25,
  challengeCompleted: 50,
} as const;

export function xpRequiredForLevel(
  level: number
): number {
  if (level <= 1) return 0;
  return Math.round(100 * Math.pow(level - 1, 1.45));
}

export function calculateLevel(
  learnerId: string,
  entries: XpLedgerEntry[]
): LearnerLevel {
  const totalXp = entries.reduce(
    (sum, entry) => sum + Math.max(0, entry.xp),
    0
  );

  let level = 1;

  while (
    totalXp >= xpRequiredForLevel(level + 1)
  ) {
    level += 1;
  }

  const currentLevelFloor =
    xpRequiredForLevel(level);
  const nextLevelFloor =
    xpRequiredForLevel(level + 1);

  return {
    learnerId,
    totalXp,
    level,
    currentLevelXp:
      totalXp - currentLevelFloor,
    nextLevelXp:
      nextLevelFloor - currentLevelFloor,
  };
}
