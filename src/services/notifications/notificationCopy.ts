import { ReminderType } from "../../domain/notifications";

export function buildNotificationCopy(
  type: ReminderType,
  language: "en" | "es",
  context?: {
    streak?: number;
    reviewCount?: number;
    weeklyXp?: number;
  }
): { title: string; body: string } {
  if (language === "es") {
    if (type === "daily_practice") {
      return {
        title: "Tu práctica diaria está lista",
        body: "Completa una actividad corta para seguir avanzando.",
      };
    }
    if (type === "streak_risk") {
      return {
        title: "Protege tu racha",
        body: `Tu racha de ${context?.streak ?? 1} días todavía está activa. Practica hoy para mantenerla.`,
      };
    }
    if (type === "review_due") {
      return {
        title: "Tienes palabras para repasar",
        body: `${context?.reviewCount ?? 1} elementos están listos para repaso.`,
      };
    }
    return {
      title: "Tu progreso semanal",
      body: `Ganaste ${context?.weeklyXp ?? 0} XP esta semana. Sigue así.`,
    };
  }

  if (type === "daily_practice") {
    return {
      title: "Your daily practice is ready",
      body: "Complete one short activity to keep moving forward.",
    };
  }
  if (type === "streak_risk") {
    return {
      title: "Protect your streak",
      body: `Your ${context?.streak ?? 1}-day streak is still active. Practice today to keep it going.`,
    };
  }
  if (type === "review_due") {
    return {
      title: "Vocabulary is ready for review",
      body: `${context?.reviewCount ?? 1} items are ready to review.`,
    };
  }
  return {
    title: "Your weekly progress",
    body: `You earned ${context?.weeklyXp ?? 0} XP this week. Keep going.`,
  };
}
