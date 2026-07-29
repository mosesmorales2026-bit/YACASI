import { supabase } from "../supabase/client";
import { LearnerStreak } from "../../domain/progress";

interface LearnerStatsRow {
  learner_id: string;
  current_streak: number;
  longest_streak: number;
  last_practice_date: string | null;
}

export async function getLearnerStreak(
  learnerId: string
): Promise<LearnerStreak> {
  const { data, error } = await supabase
    .from("learner_stats")
    .select("*")
    .eq("learner_id", learnerId)
    .maybeSingle<LearnerStatsRow>();

  if (error) throw error;

  return data
    ? {
        currentStreak: data.current_streak,
        longestStreak: data.longest_streak,
        lastPracticeDate: data.last_practice_date ?? undefined,
      }
    : {
        currentStreak: 0,
        longestStreak: 0,
      };
}

export async function saveLearnerStreak(
  learnerId: string,
  streak: LearnerStreak
): Promise<void> {
  const { error } = await supabase
    .from("learner_stats")
    .upsert(
      {
        learner_id: learnerId,
        current_streak: streak.currentStreak,
        longest_streak: streak.longestStreak,
        last_practice_date: streak.lastPracticeDate ?? null,
        updated_at: new Date().toISOString(),
      },
      { onConflict: "learner_id" }
    );

  if (error) throw error;
}
