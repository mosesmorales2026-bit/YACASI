import {
  DailyPracticePlan,
  LearnerGoal,
  LearnerMemory,
  LearnerPreference,
  SkillSignal,
} from "../domain/personalization";
import { supabase } from "../services/supabase/client";

export async function getLearnerGoals(
  learnerId: string
): Promise<LearnerGoal[]> {
  const { data, error } = await supabase
    .from("learner_goals")
    .select("*")
    .eq("learner_id", learnerId)
    .eq("active", true)
    .order("priority", {
      ascending: false,
    });

  if (error) throw error;
  return (data ?? []) as LearnerGoal[];
}

export async function getLearnerPreference(
  learnerId: string
): Promise<LearnerPreference | null> {
  const { data, error } = await supabase
    .from("learner_preferences")
    .select("*")
    .eq("learner_id", learnerId)
    .maybeSingle();

  if (error) throw error;
  return data as LearnerPreference | null;
}

export async function getLearnerMemories(
  learnerId: string
): Promise<LearnerMemory[]> {
  const { data, error } = await supabase
    .from("learner_memories")
    .select("*")
    .eq("learner_id", learnerId)
    .or(
      "expires_at.is.null,expires_at.gt.now()"
    )
    .order("updated_at", {
      ascending: false,
    });

  if (error) throw error;
  return (data ?? []) as LearnerMemory[];
}

export async function getSkillSignals(
  learnerId: string
): Promise<SkillSignal[]> {
  const { data, error } = await supabase
    .from("learner_skill_signals")
    .select("*")
    .eq("learner_id", learnerId);

  if (error) throw error;
  return (data ?? []) as SkillSignal[];
}

export async function saveDailyPlan(
  plan: DailyPracticePlan
): Promise<void> {
  const { error } = await supabase
    .from("learner_daily_plans")
    .upsert(
      {
        learner_id: plan.learnerId,
        date: plan.date,
        target_minutes: plan.targetMinutes,
        recommendations: plan.recommendations,
        focus_dimensions: plan.focusDimensions,
        explanation: plan.explanation,
      },
      {
        onConflict: "learner_id,date",
      }
    );

  if (error) throw error;
}
