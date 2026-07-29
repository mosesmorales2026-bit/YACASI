export interface MissionCompletionInput {
  learnerId: string;
  missionId: string;
  score: number;
  xpAwarded: number;
  completedAt?: string;
}

export interface LearnerStreak {
  currentStreak: number;
  longestStreak: number;
  lastPracticeDate?: string;
}

export interface DashboardSummary {
  learnerId: string;
  displayName: string;
  totalXp: number;
  currentStreak: number;
  longestStreak: number;
  completedMissions: number;
  completionPercent: number;
  averageScore: number;
  currentMissionSequence: number;
  subscriptionTier: "free" | "pro" | "organization";
  recentAchievements: {
    id: string;
    title: string;
    unlockedAt: string;
  }[];
  recentMissionIds: string[];
}
