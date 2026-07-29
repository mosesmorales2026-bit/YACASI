import {
  AchievementDefinition,
  LearnerAchievement,
} from "../domain/gamification";

export const achievementDefinitions:
  AchievementDefinition[] = [
    {
      id: "first_mission",
      name: "First Step",
      description:
        "Complete your first mission.",
      category: "curriculum",
      threshold: 1,
      hiddenUntilEarned: false,
    },
    {
      id: "seven_day_streak",
      name: "Seven Strong",
      description:
        "Complete qualifying practice seven days in a row.",
      category: "consistency",
      threshold: 7,
      hiddenUntilEarned: false,
    },
    {
      id: "fifty_words",
      name: "Word Builder",
      description:
        "Master fifty vocabulary items.",
      category: "vocabulary",
      threshold: 50,
      hiddenUntilEarned: false,
    },
    {
      id: "ten_conversations",
      name: "Conversation Starter",
      description:
        "Complete ten conversation sessions.",
      category: "speaking",
      threshold: 10,
      hiddenUntilEarned: false,
    },
    {
      id: "confidence_return",
      name: "Back At It",
      description:
        "Return and complete a session after seven inactive days.",
      category: "confidence",
      threshold: 1,
      hiddenUntilEarned: true,
    },
    {
      id: "accountability_finish",
      name: "Better Together",
      description:
        "Complete an accountability-group challenge.",
      category: "community",
      threshold: 1,
      hiddenUntilEarned: false,
    },
  ];

export function updateAchievementProgress(
  current: LearnerAchievement,
  increment: number
): LearnerAchievement {
  const definition =
    achievementDefinitions.find(
      (item) =>
        item.id === current.achievementId
    );

  if (!definition) {
    return current;
  }

  const progress = Math.min(
    definition.threshold,
    current.progress + Math.max(0, increment)
  );

  return {
    ...current,
    progress,
    earnedAt:
      progress >= definition.threshold
        ? current.earnedAt ??
          new Date().toISOString()
        : undefined,
  };
}
