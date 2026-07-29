import { supabase } from "../supabase/client";

export interface AchievementUnlock {
  achievementId: string;
  unlockedAt: string;
}

export async function listAchievementUnlocks(
  learnerId: string
): Promise<AchievementUnlock[]> {
  const { data, error } = await supabase
    .from("achievement_unlocks")
    .select("achievement_id, unlocked_at")
    .eq("learner_id", learnerId)
    .order("unlocked_at", { ascending: false });

  if (error) throw error;

  return (data ?? []).map((row) => ({
    achievementId: row.achievement_id,
    unlockedAt: row.unlocked_at,
  }));
}

export async function unlockAchievements(
  learnerId: string,
  achievementIds: string[]
): Promise<void> {
  if (!achievementIds.length) return;

  const rows = achievementIds.map((achievementId) => ({
    learner_id: learnerId,
    achievement_id: achievementId,
  }));

  const { error } = await supabase
    .from("achievement_unlocks")
    .upsert(rows, { onConflict: "learner_id,achievement_id", ignoreDuplicates: true });

  if (error) throw error;
}
