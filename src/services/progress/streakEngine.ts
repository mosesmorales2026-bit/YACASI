import { LearnerStreak } from "../../domain/progress";

function toDateOnly(value: string | Date): Date {
  const date = typeof value === "string" ? new Date(value) : value;
  return new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate()));
}

function daysBetween(a: Date, b: Date): number {
  const oneDay = 24 * 60 * 60 * 1000;
  return Math.round((toDateOnly(b).getTime() - toDateOnly(a).getTime()) / oneDay);
}

export function updateStreak(
  current: LearnerStreak,
  practiceAt: string | Date
): LearnerStreak {
  const nextDate = toDateOnly(practiceAt);

  if (!current.lastPracticeDate) {
    return {
      currentStreak: 1,
      longestStreak: Math.max(1, current.longestStreak),
      lastPracticeDate: nextDate.toISOString(),
    };
  }

  const lastDate = toDateOnly(current.lastPracticeDate);
  const gap = daysBetween(lastDate, nextDate);

  if (gap <= 0) {
    return current;
  }

  if (gap == 1) {
    const currentStreak = current.currentStreak + 1;
    return {
      currentStreak,
      longestStreak: Math.max(current.longestStreak, currentStreak),
      lastPracticeDate: nextDate.toISOString(),
    };
  }

  return {
    currentStreak: 1,
    longestStreak: Math.max(current.longestStreak, 1),
    lastPracticeDate: nextDate.toISOString(),
  };
}
