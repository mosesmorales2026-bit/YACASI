import { DailyUsage, UsageAction } from "../../domain/subscription";
import { supabase } from "../supabase/client";

interface DailyUsageRow {
  learner_id: string;
  usage_date: string;
  missions_started: number;
  ai_conversations_started: number;
}

function todayUtc(): string {
  return new Date().toISOString().slice(0, 10);
}

function mapRow(row: DailyUsageRow): DailyUsage {
  return {
    learnerId: row.learner_id,
    usageDate: row.usage_date,
    missionsStarted: row.missions_started,
    aiConversationsStarted: row.ai_conversations_started,
  };
}

export async function getDailyUsage(
  learnerId: string,
  usageDate = todayUtc()
): Promise<DailyUsage> {
  const { data, error } = await supabase
    .from("daily_usage")
    .select("*")
    .eq("learner_id", learnerId)
    .eq("usage_date", usageDate)
    .maybeSingle<DailyUsageRow>();

  if (error) throw error;

  return data
    ? mapRow(data)
    : {
        learnerId,
        usageDate,
        missionsStarted: 0,
        aiConversationsStarted: 0,
      };
}

export async function incrementDailyUsage(
  learnerId: string,
  action: UsageAction,
  usageDate = todayUtc()
): Promise<DailyUsage> {
  const current = await getDailyUsage(learnerId, usageDate);

  const payload = {
    learner_id: learnerId,
    usage_date: usageDate,
    missions_started:
      current.missionsStarted + (action === "mission_start" ? 1 : 0),
    ai_conversations_started:
      current.aiConversationsStarted + (action === "ai_conversation" ? 1 : 0),
    updated_at: new Date().toISOString(),
  };

  const { data, error } = await supabase
    .from("daily_usage")
    .upsert(payload, { onConflict: "learner_id,usage_date" })
    .select("*")
    .single<DailyUsageRow>();

  if (error) throw error;
  return mapRow(data);
}
