import {
  NotificationPreferences,
  NotificationScheduleDecision,
  ReminderType,
} from "../../domain/notifications";
import { buildNotificationCopy } from "./notificationCopy";

function inQuietHours(
  date: Date,
  preferences: NotificationPreferences
): boolean {
  if (!preferences.quietHours.enabled) return false;

  const hour = date.getHours();
  const { startHour, endHour } = preferences.quietHours;

  if (startHour === endHour) return true;
  if (startHour < endHour) {
    return hour >= startHour && hour < endHour;
  }
  return hour >= startHour || hour < endHour;
}

function atLocalTime(
  base: Date,
  hour: number,
  minute: number
): Date {
  const result = new Date(base);
  result.setHours(hour, minute, 0, 0);
  if (result.getTime() <= base.getTime()) {
    result.setDate(result.getDate() + 1);
  }
  return result;
}

export function decideNotificationSchedule(input: {
  type: ReminderType;
  preferences: NotificationPreferences;
  language: "en" | "es";
  now?: Date;
  practicedToday?: boolean;
  currentStreak?: number;
  dueReviewCount?: number;
  weeklyXp?: number;
}): NotificationScheduleDecision {
  const now = input.now ?? new Date();
  const copy = buildNotificationCopy(input.type, input.language, {
    streak: input.currentStreak,
    reviewCount: input.dueReviewCount,
    weeklyXp: input.weeklyXp,
  });

  if (!input.preferences.enabled) {
    return {
      shouldSchedule: false,
      reminderType: input.type,
      ...copy,
      reason: "disabled",
    };
  }

  if (
    input.type === "daily_practice" &&
    (!input.preferences.dailyPracticeEnabled || input.practicedToday)
  ) {
    return {
      shouldSchedule: false,
      reminderType: input.type,
      ...copy,
      reason: input.practicedToday ? "already_practiced" : "disabled",
    };
  }

  if (
    input.type === "streak_risk" &&
    (!input.preferences.streakRiskEnabled ||
      input.practicedToday ||
      (input.currentStreak ?? 0) <= 0)
  ) {
    return {
      shouldSchedule: false,
      reminderType: input.type,
      ...copy,
      reason:
        !input.preferences.streakRiskEnabled
          ? "disabled"
          : "no_streak_risk",
    };
  }

  if (
    input.type === "review_due" &&
    (!input.preferences.reviewDueEnabled ||
      (input.dueReviewCount ?? 0) <= 0)
  ) {
    return {
      shouldSchedule: false,
      reminderType: input.type,
      ...copy,
      reason:
        !input.preferences.reviewDueEnabled
          ? "disabled"
          : "nothing_due",
    };
  }

  if (
    input.type === "weekly_progress" &&
    !input.preferences.weeklyProgressEnabled
  ) {
    return {
      shouldSchedule: false,
      reminderType: input.type,
      ...copy,
      reason: "disabled",
    };
  }

  const scheduledFor = atLocalTime(
    now,
    input.preferences.dailyPracticeHour,
    input.preferences.dailyPracticeMinute
  );

  if (inQuietHours(scheduledFor, input.preferences)) {
    return {
      shouldSchedule: false,
      reminderType: input.type,
      ...copy,
      reason: "quiet_hours",
    };
  }

  return {
    shouldSchedule: true,
    reminderType: input.type,
    ...copy,
    scheduledFor: scheduledFor.toISOString(),
    reason: "scheduled",
  };
}
