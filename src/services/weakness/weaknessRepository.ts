import { LearningWeakness } from "../../domain/product";
import { WeaknessSignal } from "../../domain/dailyPractice";
import { supabase } from "../supabase/client";

export async function listLearningWeaknesses(learnerId: string): Promise<LearningWeakness[]> {
  const { data, error } = await supabase.from("learning_weaknesses").select("*").eq("learner_id", learnerId).order("severity", { ascending: false });
  if (error) throw error;
  return (data ?? []).map((row) => ({ learnerId: row.learner_id, category: row.category, key: row.weakness_key, severity: Number(row.severity), evidenceCount: row.evidence_count, lastObservedAt: row.last_observed_at }));
}

export async function recordWeaknessSignals(learnerId: string, signals: WeaknessSignal[]): Promise<void> {
  for (const signal of signals) {
    const { data: existing, error: readError } = await supabase.from("learning_weaknesses").select("*").eq("learner_id", learnerId).eq("category", signal.category).eq("weakness_key", signal.key).maybeSingle();
    if (readError) throw readError;
    const evidenceCount = (existing?.evidence_count ?? 0) + Math.max(1, signal.evidenceCount);
    const severity = Math.min(100, Math.round(((Number(existing?.severity ?? 0) * (existing?.evidence_count ?? 0)) + signal.severity * Math.max(1, signal.evidenceCount)) / evidenceCount));
    const { error } = await supabase.from("learning_weaknesses").upsert({ learner_id: learnerId, category: signal.category, weakness_key: signal.key, severity, evidence_count: evidenceCount, last_observed_at: new Date().toISOString(), source_mission_id: signal.sourceMissionId ?? null }, { onConflict: "learner_id,category,weakness_key" });
    if (error) throw error;
  }
}

export async function decayResolvedWeakness(learnerId: string, category: string, key: string, amount = 10): Promise<void> {
  const { data, error } = await supabase.from("learning_weaknesses").select("severity").eq("learner_id", learnerId).eq("category", category).eq("weakness_key", key).maybeSingle();
  if (error) throw error;
  if (!data) return;
  const { error: updateError } = await supabase.from("learning_weaknesses").update({ severity: Math.max(0, Number(data.severity)-amount), last_observed_at: new Date().toISOString() }).eq("learner_id", learnerId).eq("category", category).eq("weakness_key", key);
  if (updateError) throw updateError;
}
