export type AchievementCategory =
  | "consistency"
  | "curriculum"
  | "speaking"
  | "vocabulary"
  | "confidence"
  | "community";

export type ChallengeType =
  | "individual"
  | "accountability_group"
  | "community";

export type ChallengeStatus =
  | "draft"
  | "active"
  | "completed"
  | "cancelled";

export type CommunityVisibility =
  | "private"
  | "accountability_group"
  | "public_alias";

export interface XpLedgerEntry {
  id: string;
  learnerId: string;
  sourceType: string;
  sourceId?: string;
  xp: number;
  reason: string;
  occurredAt: string;
}

export interface LearnerLevel {
  learnerId: string;
  totalXp: number;
  level: number;
  currentLevelXp: number;
  nextLevelXp: number;
}

export interface AchievementDefinition {
  id: string;
  name: string;
  description: string;
  category: AchievementCategory;
  threshold: number;
  hiddenUntilEarned: boolean;
}

export interface LearnerAchievement {
  learnerId: string;
  achievementId: string;
  progress: number;
  earnedAt?: string;
}

export interface StreakState {
  learnerId: string;
  currentStreak: number;
  longestStreak: number;
  lastQualifyingDate?: string;
  freezeBalance: number;
  freezeUsedDate?: string;
}

export interface LearningChallenge {
  id: string;
  title: string;
  description: string;
  type: ChallengeType;
  status: ChallengeStatus;
  startDate: string;
  endDate: string;
  targetMetric:
    | "mission_completions"
    | "practice_minutes"
    | "speaking_sessions"
    | "review_items";
  targetValue: number;
  ownerLearnerId?: string;
  groupId?: string;
  participantLimit?: number;
}

export interface ChallengeProgress {
  challengeId: string;
  learnerId: string;
  progress: number;
  completedAt?: string;
}

export interface AccountabilityGroup {
  id: string;
  name: string;
  createdBy: string;
  maxMembers: number;
  visibility: "invite_only";
  createdAt: string;
}

export interface GroupMember {
  groupId: string;
  learnerId: string;
  alias: string;
  role: "owner" | "member";
  joinedAt: string;
  shareStreak: boolean;
  shareWeeklyProgress: boolean;
}

export interface CommunityReport {
  id: string;
  reporterLearnerId: string;
  targetType: "alias" | "group" | "challenge";
  targetId: string;
  reason:
    | "harassment"
    | "spam"
    | "impersonation"
    | "unsafe_content"
    | "privacy"
    | "other";
  details?: string;
  status:
    | "submitted"
    | "reviewing"
    | "resolved"
    | "dismissed";
  createdAt: string;
}
