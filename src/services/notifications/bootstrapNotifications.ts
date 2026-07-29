import { configureNotifications } from "./notificationOrchestrator";

export async function bootstrapLearnerNotifications(input: {
  learnerId: string;
  language: "en" | "es";
  practicedToday: boolean;
}) {
  try {
    return await configureNotifications(input);
  } catch (error) {
    console.warn("Notification bootstrap failed", error);
    return null;
  }
}
