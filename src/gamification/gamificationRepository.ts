import {
  AccountabilityGroup,
  ChallengeProgress,
  LearningChallenge,
  LearnerAchievement,
  StreakState,
  XpLedgerEntry,
} from "../domain/gamification";
import { supabase } from "../services/supabase/client";

export async function getXpLedger(
  learnerId: string
): Promise<XpLedgerEntry[]> {
  const { data, error } = await supabase
    .from("xp_ledger")
    .select("*")
    .eq("learner_id", learnerId)
    .order("occurred_at", {
      ascending: false,
    });

  if (error) throw error;
  return (data ?? []) as XpLedgerEntry[];
}

export async function getAchievements(
  learnerId: string
): Promise<LearnerAchievement[]> {
  const { data, error } = await supabase
    .from("learner_achievements")
    .select("*")
    .eq("learner_id", learnerId);

  if (error) throw error;
  return (data ?? []) as LearnerAchievement[];
}

export async function getStreak(
  learnerId: string
): Promise<StreakState | null> {
  const { data, error } = await supabase
    .from("learner_streaks")
    .select("*")
    .eq("learner_id", learnerId)
    .maybeSingle();

  if (error) throw error;
  return data as StreakState | null;
}

export async function listActiveChallenges():
  Promise<LearningChallenge[]> {
  const { data, error } = await supabase
    .from("learning_challenges")
    .select("*")
    .eq("status", "active")
    .order("end_date", {
      ascending: true,
    });

  if (error) throw error;
  return (data ?? []) as LearningChallenge[];
}

export async function getChallengeProgress(
  learnerId: string
): Promise<ChallengeProgress[]> {
  const { data, error } = await supabase
    .from("challenge_progress")
    .select("*")
    .eq("learner_id", learnerId);

  if (error) throw error;
  return (data ?? []) as ChallengeProgress[];
}

export async function getGroups(
  learnerId: string
): Promise<AccountabilityGroup[]> {
  const { data, error } = await supabase.rpc(
    "learner_accountability_groups",
    {
      target_learner_id: learnerId,
    }
  );

  if (error) throw error;
  return (data ?? []) as AccountabilityGroup[];
}
