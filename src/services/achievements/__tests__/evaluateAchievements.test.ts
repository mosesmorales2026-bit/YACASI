import { evaluateAchievements } from "../evaluateAchievements";

describe("evaluateAchievements (unit-unlock / achievement-unlock calculation)", () => {
  it("unlocks first-conversation once the missions_completed threshold is met", () => {
    const unlocked = evaluateAchievements(
      { completedMissions: 1, streakDays: 0, totalXp: 50, completedUnits: [] },
      []
    );
    expect(unlocked.map((a) => a.id)).toContain("first-conversation");
  });

  it("does not unlock ten-missions before the threshold is reached", () => {
    const unlocked = evaluateAchievements(
      { completedMissions: 2, streakDays: 0, totalXp: 95, completedUnits: [] },
      ["first-conversation"]
    );
    expect(unlocked.map((a) => a.id)).not.toContain("ten-missions");
  });

  it("does not re-unlock an achievement already present in alreadyUnlocked (prevents duplicate-reward inflation)", () => {
    const unlocked = evaluateAchievements(
      { completedMissions: 5, streakDays: 0, totalXp: 200, completedUnits: [] },
      ["first-conversation"]
    );
    expect(unlocked.map((a) => a.id)).not.toContain("first-conversation");
  });

  it("unlocks a unit-based achievement only when the exact unit name is present", () => {
    const unlocked = evaluateAchievements(
      { completedMissions: 60, streakDays: 0, totalXp: 3000, completedUnits: ["Government & DMV"] },
      []
    );
    expect(unlocked.map((a) => a.id)).toContain("dmv-master");
    expect(unlocked.map((a) => a.id)).not.toContain("negotiator");
  });

  it("unlocks streak-based and xp-based achievements at their thresholds", () => {
    const unlocked = evaluateAchievements(
      { completedMissions: 10, streakDays: 7, totalXp: 5000, completedUnits: [] },
      ["first-conversation", "ten-missions"]
    );
    const ids = unlocked.map((a) => a.id);
    expect(ids).toContain("seven-day-streak");
    expect(ids).toContain("five-thousand-xp");
  });

  it("can return multiple newly-earned achievements in a single evaluation", () => {
    const unlocked = evaluateAchievements(
      { completedMissions: 70, streakDays: 30, totalXp: 5000, completedUnits: ["Government & DMV", "Advanced Conversations"] },
      []
    );
    const ids = unlocked.map((a) => a.id);
    expect(ids).toEqual(
      expect.arrayContaining([
        "first-conversation",
        "ten-missions",
        "core-graduate",
        "seven-day-streak",
        "thirty-day-streak",
        "dmv-master",
        "negotiator",
        "five-thousand-xp",
      ])
    );
    expect(ids).toHaveLength(8);
  });
});
