import * as Device from "expo-device";
import * as Notifications from "expo-notifications";
import {
  NotificationPreferences,
  NotificationScheduleDecision,
} from "../../domain/notifications";

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

export async function requestNotificationPermission(): Promise<boolean> {
  if (!Device.isDevice) return false;

  const current = await Notifications.getPermissionsAsync();
  if (current.granted) return true;

  const result = await Notifications.requestPermissionsAsync();
  return result.granted;
}

export async function getPushToken(): Promise<string | undefined> {
  if (!Device.isDevice) return undefined;
  const granted = await requestNotificationPermission();
  if (!granted) return undefined;

  const token = await Notifications.getExpoPushTokenAsync();
  return token.data;
}

export async function scheduleLocalNotification(
  decision: NotificationScheduleDecision
): Promise<string | null> {
  if (!decision.shouldSchedule || !decision.scheduledFor) {
    return null;
  }

  return Notifications.scheduleNotificationAsync({
    content: {
      title: decision.title,
      body: decision.body,
      data: {
        reminderType: decision.reminderType,
      },
    },
    trigger: {
      type: Notifications.SchedulableTriggerInputTypes.DATE,
      date: new Date(decision.scheduledFor),
    },
  });
}

export async function cancelScheduledNotification(
  notificationId?: string
): Promise<void> {
  if (!notificationId) return;
  await Notifications.cancelScheduledNotificationAsync(
    notificationId
  );
}

export async function cancelAllYacasiNotifications(): Promise<void> {
  await Notifications.cancelAllScheduledNotificationsAsync();
}

export async function scheduleDailyPracticeReminder(
  preferences: NotificationPreferences,
  language: "en" | "es",
  practicedToday: boolean
) {
  const { decideNotificationSchedule } =
    await import("./schedulingRules");

  const decision = decideNotificationSchedule({
    type: "daily_practice",
    preferences,
    language,
    practicedToday,
  });

  return {
    decision,
    notificationId:
      await scheduleLocalNotification(decision),
  };
}
