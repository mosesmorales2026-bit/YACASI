/**
 * Mocks the Supabase client boundary (see progressRepository.test.ts for the
 * rationale) to verify unlockAchievements() issues an idempotent upsert
 * (ignoreDuplicates) rather than a plain insert that would error or
 * duplicate on a second unlock attempt for the same achievement.
 */
import { unlockAchievements, listAchievementUnlocks } from "../achievementRepository";

const upsertCalls: Array<{ rows: any; options: any }> = [];
const resultQueue: Array<{ data: any; error: any }> = [];

function nextResult() {
  const next = resultQueue.shift();
  if (!next) return { data: null, error: null };
  return next;
}

jest.mock("../../supabase/client", () => ({
  supabase: {
    from: jest.fn(() => ({
      select: jest.fn(function (this: any) {
        return this;
      }),
      eq: jest.fn(function (this: any) {
        return this;
      }),
      order: jest.fn(function (this: any) {
        return Promise.resolve(nextResult());
      }),
      upsert: jest.fn((rows: any, options: any) => {
        upsertCalls.push({ rows, options });
        return Promise.resolve({ data: null, error: null });
      }),
    })),
  },
}));

describe("unlockAchievements (idempotency)", () => {
  beforeEach(() => {
    upsertCalls.length = 0;
    resultQueue.length = 0;
  });

  it("upserts with ignoreDuplicates + a composite onConflict key, not a plain insert", async () => {
    await unlockAchievements("learner-1", ["first-conversation"]);
    expect(upsertCalls).toHaveLength(1);
    expect(upsertCalls[0].options).toEqual({
      onConflict: "learner_id,achievement_id",
      ignoreDuplicates: true,
    });
    expect(upsertCalls[0].rows).toEqual([
      { learner_id: "learner-1", achievement_id: "first-conversation" },
    ]);
  });

  it("is a no-op (issues no Supabase call at all) for an empty achievement list, rather than an empty write", async () => {
    await unlockAchievements("learner-1", []);
    expect(upsertCalls).toHaveLength(0);
  });

  it("re-unlocking the same achievement issues the same idempotent upsert shape again (safe to call twice)", async () => {
    await unlockAchievements("learner-1", ["first-conversation"]);
    await unlockAchievements("learner-1", ["first-conversation"]);
    expect(upsertCalls).toHaveLength(2);
    expect(upsertCalls[1].options.ignoreDuplicates).toBe(true);
  });
});

describe("listAchievementUnlocks (progression reads)", () => {
  beforeEach(() => {
    resultQueue.length = 0;
  });

  it("maps unlock rows to the domain shape", async () => {
    resultQueue.push({
      data: [{ achievement_id: "first-conversation", unlocked_at: "2026-07-30T00:00:00.000Z" }],
      error: null,
    });
    const result = await listAchievementUnlocks("learner-1");
    expect(result).toEqual([
      { achievementId: "first-conversation", unlockedAt: "2026-07-30T00:00:00.000Z" },
    ]);
  });
});
