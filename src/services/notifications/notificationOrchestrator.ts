import { getDashboardSummary } from "../dashboard/dashboardRepository";
import { listVocabularyMastery } from "../vocabulary/masteryRepository";
import {
  getNotificationPreferences,
  saveNotificationPreferences,
} from "./notificationPreferencesRepository";
import {
  getPushToken,
  scheduleLocalNotification,
} from "./localNotificationService";
import { decideNotificationSchedule } from "./schedulingRules";

export async function configureNotifications(input: {
  learnerId: string;
  language: "en" | "es";
  practicedToday: boolean;
}) {
  const preferences =
    await getNotificationPreferences(input.learnerId);

  const pushToken = await getPushToken();
  const saved = await saveNotificationPreferences({
    ...preferences,
    pushToken,
  });

  const dashboard = await getDashboardSummary(input.learnerId);
  const mastery = await listVocabularyMastery(input.learnerId);
  const dueReviewCount = mastery.filter((item) => {
    if (!item.nextReviewAt) return true;
    return new Date(item.nextReviewAt).getTime() <= Date.now();
  }).length;

  const decisions = [
    decideNotificationSchedule({
      type: "daily_practice",
      preferences: saved,
      language: input.language,
      practicedToday: input.practicedToday,
      currentStreak: dashboard.currentStreak,
    }),
    decideNotificationSchedule({
      type: "streak_risk",
      preferences: saved,
      language: input.language,
      practicedToday: input.practicedToday,
      currentStreak: dashboard.currentStreak,
    }),
    decideNotificationSchedule({
      type: "review_due",
      preferences: saved,
      language: input.language,
      dueReviewCount,
    }),
  ];

  const scheduled = [];
  for (const decision of decisions) {
    const notificationId =
      await scheduleLocalNotification(decision);
    scheduled.push({
      decision,
      notificationId,
    });
  }

  return {
    preferences: saved,
    scheduled,
  };
}
