import { updateStreak } from "../streakEngine";
import { LearnerStreak } from "../../../domain/progress";

const noPractice: LearnerStreak = { currentStreak: 0, longestStreak: 0 };

describe("updateStreak", () => {
  it("starts a new streak at 1 on first-ever practice", () => {
    const result = updateStreak(noPractice, "2026-01-01T10:00:00.000Z");
    expect(result.currentStreak).toBe(1);
    expect(result.longestStreak).toBe(1);
  });

  it("does not increment on a second practice the same day (idempotent same-day writes)", () => {
    const day1 = updateStreak(noPractice, "2026-01-01T10:00:00.000Z");
    const sameDayAgain = updateStreak(day1, "2026-01-01T22:00:00.000Z");
    expect(sameDayAgain).toEqual(day1);
    expect(sameDayAgain.currentStreak).toBe(1);
  });

  it("increments on consecutive-day practice and raises longestStreak", () => {
    const day1 = updateStreak(noPractice, "2026-01-01T10:00:00.000Z");
    const day2 = updateStreak(day1, "2026-01-02T10:00:00.000Z");
    expect(day2.currentStreak).toBe(2);
    expect(day2.longestStreak).toBe(2);
  });

  it("resets to 1 after a gap of more than one day, but preserves longestStreak", () => {
    const day1 = updateStreak(noPractice, "2026-01-01T10:00:00.000Z");
    const day2 = updateStreak(day1, "2026-01-02T10:00:00.000Z");
    const day2plus = updateStreak(day2, "2026-01-02T23:59:00.000Z");
    const afterGap = updateStreak(day2plus, "2026-01-10T10:00:00.000Z");
    expect(afterGap.currentStreak).toBe(1);
    expect(afterGap.longestStreak).toBe(2);
  });

  it("ignores out-of-order/backdated practice (gap < 0)", () => {
    const day5 = updateStreak(noPractice, "2026-01-05T10:00:00.000Z");
    const backdated = updateStreak(day5, "2026-01-01T10:00:00.000Z");
    expect(backdated).toEqual(day5);
  });
});
