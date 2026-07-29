import { supabase } from "../supabase/client";

export async function recordConversationWeaknessSignals(
  learnerId: string,
  signals: {
    category: string;
    severity: number;
    evidence: string;
  }[]
): Promise<void> {
  if (!signals.length) return;

  for (const signal of signals) {
    const normalizedCategory =
      signal.category === "task_completion"
        ? "taskCompletion"
        : signal.category;

    const { data, error } = await supabase
      .from("learning_weaknesses")
      .select("*")
      .eq("learner_id", learnerId)
      .eq("category", normalizedCategory)
      .maybeSingle();

    if (error) throw error;

    const evidence = Array.isArray(data?.evidence)
      ? [...data.evidence, signal.evidence].slice(-10)
      : [signal.evidence];

    const { error: upsertError } = await supabase
      .from("learning_weaknesses")
      .upsert(
        {
          learner_id: learnerId,
          category: normalizedCategory,
          severity: Math.max(Number(data?.severity ?? 0), signal.severity),
          evidence,
          updated_at: new Date().toISOString(),
        },
        { onConflict: "learner_id,category" }
      );

    if (upsertError) throw upsertError;
  }
}
