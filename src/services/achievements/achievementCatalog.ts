export type AchievementRule =
  | { type: "missions_completed"; threshold: number }
  | { type: "streak_days"; threshold: number }
  | { type: "unit_completed"; unit: string }
  | { type: "xp"; threshold: number };
export interface AchievementDefinition { id: string; title: string; description: string; rule: AchievementRule; }
export const achievementCatalog: AchievementDefinition[] = [
  { id: "first-conversation", title: "First Conversation", description: "Complete your first mission.", rule: { type: "missions_completed", threshold: 1 } },
  { id: "ten-missions", title: "Building Momentum", description: "Complete 10 missions.", rule: { type: "missions_completed", threshold: 10 } },
  { id: "core-graduate", title: "YACASI Core Graduate", description: "Complete all 70 core missions.", rule: { type: "missions_completed", threshold: 70 } },
  { id: "seven-day-streak", title: "Consistent Learner", description: "Practice for 7 consecutive days.", rule: { type: "streak_days", threshold: 7 } },
  { id: "thirty-day-streak", title: "Language Habit", description: "Practice for 30 consecutive days.", rule: { type: "streak_days", threshold: 30 } },
  { id: "dmv-master", title: "DMV Master", description: "Complete Government & DMV.", rule: { type: "unit_completed", unit: "Government & DMV" } },
  { id: "negotiator", title: "Negotiator", description: "Complete Advanced Conversations.", rule: { type: "unit_completed", unit: "Advanced Conversations" } },
  { id: "five-thousand-xp", title: "5K Club", description: "Earn 5,000 XP.", rule: { type: "xp", threshold: 5000 } },
];
