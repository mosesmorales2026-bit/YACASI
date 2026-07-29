import { MissionProgress } from "../../domain/product";
import { MissionCompletionInput } from "../../domain/progress";
import { supabase } from "../supabase/client";

interface MissionProgressRow {
  learner_id: string;
  mission_id: string;
  completed: boolean;
  score: number;
  xp_earned: number;
  attempts: number;
  last_completed_at: string | null;
}

function mapRow(row: MissionProgressRow): MissionProgress {
  return {
    learnerId: row.learner_id,
    missionId: row.mission_id,
    completed: row.completed,
    score: row.score,
    xpEarned: row.xp_earned,
    attempts: row.attempts,
    lastCompletedAt: row.last_completed_at ?? undefined,
  };
}

export async function listMissionProgress(
  learnerId: string
): Promise<MissionProgress[]> {
  const { data, error } = await supabase
    .from("mission_progress")
    .select("*")
    .eq("learner_id", learnerId)
    .order("last_completed_at", { ascending: false });

  if (error) throw error;
  return (data as MissionProgressRow[]).map(mapRow);
}

export async function getMissionProgress(
  learnerId: string,
  missionId: string
): Promise<MissionProgress | null> {
  const { data, error } = await supabase
    .from("mission_progress")
    .select("*")
    .eq("learner_id", learnerId)
    .eq("mission_id", missionId)
    .maybeSingle<MissionProgressRow>();

  if (error) throw error;
  return data ? mapRow(data) : null;
}

export async function recordMissionCompletion(
  input: MissionCompletionInput
): Promise<MissionProgress> {
  const existing = await getMissionProgress(input.learnerId, input.missionId);
  const completedAt = input.completedAt ?? new Date().toISOString();

  const payload = {
    learner_id: input.learnerId,
    mission_id: input.missionId,
    completed: true,
    score: Math.max(existing?.score ?? 0, input.score),
    xp_earned: Math.max(existing?.xpEarned ?? 0, input.xpAwarded),
    attempts: (existing?.attempts ?? 0) + 1,
    last_completed_at: completedAt,
  };

  const { data, error } = await supabase
    .from("mission_progress")
    .upsert(payload, { onConflict: "learner_id,mission_id" })
    .select("*")
    .single<MissionProgressRow>();

  if (error) throw error;
  return mapRow(data);
}

export async function recordMissionAttempt(
  learnerId: string,
  missionId: string
): Promise<MissionProgress> {
  const existing = await getMissionProgress(learnerId, missionId);

  const payload = {
    learner_id: learnerId,
    mission_id: missionId,
    completed: existing?.completed ?? false,
    score: existing?.score ?? 0,
    xp_earned: existing?.xpEarned ?? 0,
    attempts: (existing?.attempts ?? 0) + 1,
    last_completed_at: existing?.lastCompletedAt ?? null,
  };

  const { data, error } = await supabase
    .from("mission_progress")
    .upsert(payload, { onConflict: "learner_id,mission_id" })
    .select("*")
    .single<MissionProgressRow>();

  if (error) throw error;
  return mapRow(data);
}
