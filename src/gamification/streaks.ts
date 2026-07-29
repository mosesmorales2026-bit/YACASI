import {
  StreakState,
} from "../domain/gamification";

function dateDiffDays(
  earlier: string,
  later: string
): number {
  const a = new Date(`${earlier}T00:00:00Z`);
  const b = new Date(`${later}T00:00:00Z`);
  return Math.round(
    (b.getTime() - a.getTime()) /
      (24 * 60 * 60 * 1000)
  );
}

export function applyQualifyingPractice(input: {
  state: StreakState;
  qualifyingDate: string;
}): StreakState {
  const { state, qualifyingDate } = input;

  if (!state.lastQualifyingDate) {
    return {
      ...state,
      currentStreak: 1,
      longestStreak: Math.max(
        state.longestStreak,
        1
      ),
      lastQualifyingDate: qualifyingDate,
    };
  }

  const gap = dateDiffDays(
    state.lastQualifyingDate,
    qualifyingDate
  );

  if (gap <= 0) {
    return state;
  }

  if (gap == 1) {
    const nextStreak =
      state.currentStreak + 1;
    return {
      ...state,
      currentStreak: nextStreak,
      longestStreak: Math.max(
        state.longestStreak,
        nextStreak
      ),
      lastQualifyingDate: qualifyingDate,
    };
  }

  if (
    gap == 2 &&
    state.freezeBalance > 0
  ) {
    return {
      ...state,
      currentStreak:
        state.currentStreak + 1,
      longestStreak: Math.max(
        state.longestStreak,
        state.currentStreak + 1
      ),
      lastQualifyingDate: qualifyingDate,
      freezeBalance:
        state.freezeBalance - 1,
      freezeUsedDate: qualifyingDate,
    };
  }

  return {
    ...state,
    currentStreak: 1,
    longestStreak: Math.max(
      state.longestStreak,
      1
    ),
    lastQualifyingDate: qualifyingDate,
  };
}
