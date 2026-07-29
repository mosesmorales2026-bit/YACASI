import { NotificationPreferences } from "../../domain/notifications";
import { supabase } from "../supabase/client";

interface NotificationPreferencesRow {
  learner_id: string;
  enabled: boolean;
  timezone: string;
  daily_practice_enabled: boolean;
  daily_practice_hour: number;
  daily_practice_minute: number;
  streak_risk_enabled: boolean;
  review_due_enabled: boolean;
  weekly_progress_enabled: boolean;
  weekly_progress_day: number;
  quiet_hours_enabled: boolean;
  quiet_hours_start: number;
  quiet_hours_end: number;
  push_token: string | null;
  updated_at: string;
}

function mapRow(
  row: NotificationPreferencesRow
): NotificationPreferences {
  return {
    learnerId: row.learner_id,
    enabled: row.enabled,
    timezone: row.timezone,
    dailyPracticeEnabled: row.daily_practice_enabled,
    dailyPracticeHour: row.daily_practice_hour,
    dailyPracticeMinute: row.daily_practice_minute,
    streakRiskEnabled: row.streak_risk_enabled,
    reviewDueEnabled: row.review_due_enabled,
    weeklyProgressEnabled: row.weekly_progress_enabled,
    weeklyProgressDay: row.weekly_progress_day,
    quietHours: {
      enabled: row.quiet_hours_enabled,
      startHour: row.quiet_hours_start,
      endHour: row.quiet_hours_end,
    },
    pushToken: row.push_token ?? undefined,
    updatedAt: row.updated_at,
  };
}

export function defaultNotificationPreferences(
  learnerId: string
): NotificationPreferences {
  return {
    learnerId,
    enabled: true,
    timezone:
      Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC",
    dailyPracticeEnabled: true,
    dailyPracticeHour: 19,
    dailyPracticeMinute: 0,
    streakRiskEnabled: true,
    reviewDueEnabled: true,
    weeklyProgressEnabled: true,
    weeklyProgressDay: 0,
    quietHours: {
      enabled: true,
      startHour: 22,
      endHour: 8,
    },
  };
}

export async function getNotificationPreferences(
  learnerId: string
): Promise<NotificationPreferences> {
  const { data, error } = await supabase
    .from("notification_preferences")
    .select("*")
    .eq("learner_id", learnerId)
    .maybeSingle<NotificationPreferencesRow>();

  if (error) throw error;
  return data
    ? mapRow(data)
    : defaultNotificationPreferences(learnerId);
}

export async function saveNotificationPreferences(
  preferences: NotificationPreferences
): Promise<NotificationPreferences> {
  const { data, error } = await supabase
    .from("notification_preferences")
    .upsert(
      {
        learner_id: preferences.learnerId,
        enabled: preferences.enabled,
        timezone: preferences.timezone,
        daily_practice_enabled:
          preferences.dailyPracticeEnabled,
        daily_practice_hour:
          preferences.dailyPracticeHour,
        daily_practice_minute:
          preferences.dailyPracticeMinute,
        streak_risk_enabled:
          preferences.streakRiskEnabled,
        review_due_enabled:
          preferences.reviewDueEnabled,
        weekly_progress_enabled:
          preferences.weeklyProgressEnabled,
        weekly_progress_day:
          preferences.weeklyProgressDay,
        quiet_hours_enabled:
          preferences.quietHours.enabled,
        quiet_hours_start:
          preferences.quietHours.startHour,
        quiet_hours_end:
          preferences.quietHours.endHour,
        push_token: preferences.pushToken ?? null,
        updated_at: new Date().toISOString(),
      },
      { onConflict: "learner_id" }
    )
    .select("*")
    .single<NotificationPreferencesRow>();

  if (error) throw error;
  return mapRow(data);
}
