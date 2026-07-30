/**
 * Mocks the Supabase client at the module boundary so these tests exercise
 * the repository's own logic (idempotent upsert payload construction, row
 * mapping, error propagation) without a live backend. This is a substitute
 * for a real Supabase project, not a replacement for it — see
 * docs/PHASE3_LIVE_SUPABASE_E2E_REPORT.md for what was verified against real
 * Postgres/RLS instead (SQL harness) and what still needs a live project.
 */
import { recordMissionCompletion, getMissionProgress, listMissionProgress } from "../progressRepository";

const resultQueue: Array<{ data: any; error: any }> = [];
let lastUpsertPayload: any = null;

function nextResult() {
  const next = resultQueue.shift();
  if (!next) throw new Error("Test setup error: no queued Supabase result.");
  return next;
}

function makeChainable() {
  const chain: any = {
    select: jest.fn(() => chain),
    eq: jest.fn(() => chain),
    order: jest.fn(() => chain),
    // Captures the real payload the production code computed (Math.max
    // score/xp, incremented attempts) instead of trusting a hand-typed
    // canned response — `single()` below echoes it back, simulating
    // Postgres's `.select("*")` RETURNING clause on a real upsert.
    upsert: jest.fn((payload: any) => {
      lastUpsertPayload = payload;
      return chain;
    }),
    insert: jest.fn(() => chain),
    update: jest.fn(() => chain),
    maybeSingle: jest.fn(() => Promise.resolve(nextResult())),
    single: jest.fn(() =>
      Promise.resolve(
        lastUpsertPayload ? { data: lastUpsertPayload, error: null } : nextResult()
      )
    ),
    then: (resolve: any) => resolve(nextResult()),
  };
  return chain;
}

jest.mock("../../supabase/client", () => ({
  supabase: {
    from: jest.fn(() => makeChainable()),
  },
}));

describe("progressRepository (progression reads)", () => {
  beforeEach(() => {
    resultQueue.length = 0;
  });

  it("maps a mission_progress row from snake_case to the domain shape", async () => {
    resultQueue.push({
      data: {
        learner_id: "learner-1",
        mission_id: "001-es",
        completed: true,
        score: 90,
        xp_earned: 50,
        attempts: 1,
        last_completed_at: "2026-07-30T00:00:00.000Z",
      },
      error: null,
    });

    const result = await getMissionProgress("learner-1", "001-es");
    expect(result).toEqual({
      learnerId: "learner-1",
      missionId: "001-es",
      completed: true,
      score: 90,
      xpEarned: 50,
      attempts: 1,
      lastCompletedAt: "2026-07-30T00:00:00.000Z",
    });
  });

  it("returns null (not a throw) when no progress row exists yet for a mission", async () => {
    resultQueue.push({ data: null, error: null });
    const result = await getMissionProgress("learner-1", "999-es");
    expect(result).toBeNull();
  });

  it("propagates a Supabase error (e.g. RLS denial for an unauthenticated/foreign request) rather than swallowing it", async () => {
    resultQueue.push({ data: null, error: { message: "new row violates row-level security policy" } });
    await expect(getMissionProgress("learner-1", "001-es")).rejects.toEqual({
      message: "new row violates row-level security policy",
    });
  });

  it("maps a full list of progress rows in order", async () => {
    resultQueue.push({
      data: [
        { learner_id: "learner-1", mission_id: "002-es", completed: true, score: 85, xp_earned: 45, attempts: 1, last_completed_at: "2026-07-30T01:00:00.000Z" },
        { learner_id: "learner-1", mission_id: "001-es", completed: true, score: 90, xp_earned: 50, attempts: 1, last_completed_at: "2026-07-29T00:00:00.000Z" },
      ],
      error: null,
    });
    const result = await listMissionProgress("learner-1");
    expect(result).toHaveLength(2);
    expect(result[0].missionId).toBe("002-es");
  });
});

describe("recordMissionCompletion (idempotency / no reward inflation)", () => {
  beforeEach(() => {
    resultQueue.length = 0;
    lastUpsertPayload = null;
  });

  it("uses the raw score/xp on first completion (no prior row)", async () => {
    resultQueue.push({ data: null, error: null }); // getMissionProgress: no existing row

    const result = await recordMissionCompletion({
      learnerId: "learner-1",
      missionId: "001-es",
      score: 90,
      xpAwarded: 50,
    });

    expect(result.score).toBe(90);
    expect(result.xpEarned).toBe(50);
    expect(result.attempts).toBe(1);
  });

  it("does not inflate score/xp on a duplicate/retry completion with identical or lower values", async () => {
    // existing row already has score 90 / xp 50 from the first completion
    resultQueue.push({
      data: { learner_id: "learner-1", mission_id: "001-es", completed: true, score: 90, xp_earned: 50, attempts: 1, last_completed_at: "t" },
      error: null,
    });

    const result = await recordMissionCompletion({
      learnerId: "learner-1",
      missionId: "001-es",
      score: 90, // identical retry submission
      xpAwarded: 50,
    });

    expect(result.xpEarned).toBe(50); // NOT 100 — Math.max, not additive
    expect(result.score).toBe(90);
    expect(result.attempts).toBe(2); // attempts does increment (tracks tries)
  });

  it("keeps the higher of two different scores rather than overwriting with a lower one", async () => {
    resultQueue.push({
      data: { learner_id: "learner-1", mission_id: "001-es", completed: true, score: 95, xp_earned: 60, attempts: 1, last_completed_at: "t" },
      error: null,
    });

    const result = await recordMissionCompletion({
      learnerId: "learner-1",
      missionId: "001-es",
      score: 70, // a worse retry attempt
      xpAwarded: 30,
    });

    expect(result.score).toBe(95);
    expect(result.xpEarned).toBe(60);
  });
});
