export type ReminderType =
  | "daily_practice"
  | "streak_risk"
  | "review_due"
  | "weekly_progress";

export interface QuietHours {
  enabled: boolean;
  startHour: number;
  endHour: number;
}

export interface NotificationPreferences {
  learnerId: string;
  enabled: boolean;
  timezone: string;
  dailyPracticeEnabled: boolean;
  dailyPracticeHour: number;
  dailyPracticeMinute: number;
  streakRiskEnabled: boolean;
  reviewDueEnabled: boolean;
  weeklyProgressEnabled: boolean;
  weeklyProgressDay: number;
  quietHours: QuietHours;
  pushToken?: string;
  updatedAt?: string;
}

export interface NotificationScheduleDecision {
  shouldSchedule: boolean;
  reminderType: ReminderType;
  title: string;
  body: string;
  scheduledFor?: string;
  reason:
    | "scheduled"
    | "disabled"
    | "quiet_hours"
    | "already_practiced"
    | "no_streak_risk"
    | "nothing_due";
}
