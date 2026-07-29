import { DailyPracticeSession } from "../../domain/dailyPractice";
import { supabase } from "../supabase/client";

function map(row: any): DailyPracticeSession { return { id: row.id, learnerId: row.learner_id, practiceDate: row.practice_date, language: row.language, level: row.level, activities: row.activities ?? [], status: row.status, completedActivityIds: row.completed_activity_ids ?? [], totalXpEarned: row.total_xp_earned, createdAt: row.created_at, completedAt: row.completed_at ?? undefined }; }

export async function getDailyPracticeSession(learnerId: string, practiceDate = new Date().toISOString().slice(0,10)): Promise<DailyPracticeSession|null> {
  const { data, error } = await supabase.from("daily_practice_sessions").select("*").eq("learner_id", learnerId).eq("practice_date", practiceDate).maybeSingle(); if(error) throw error; return data?map(data):null;
}
export async function createDailyPracticeSession(input: Omit<DailyPracticeSession,"id"|"createdAt"|"completedActivityIds"|"totalXpEarned"|"status">): Promise<DailyPracticeSession> {
  const { data, error } = await supabase.from("daily_practice_sessions").insert({ learner_id: input.learnerId, practice_date: input.practiceDate, language: input.language, level: input.level, activities: input.activities, status:'planned', completed_activity_ids:[], total_xp_earned:0 }).select("*").single(); if(error) throw error; return map(data);
}
export async function completePracticeActivity(session: DailyPracticeSession, activityId: string): Promise<DailyPracticeSession> {
  if(session.completedActivityIds.includes(activityId)) return session;
  const target=session.activities.find(a=>a.id===activityId); if(!target) throw new Error('Practice activity not found.');
  const completed=[...session.completedActivityIds,activityId]; const done=completed.length>=session.activities.length;
  const { data, error } = await supabase.from("daily_practice_sessions").update({ completed_activity_ids:completed, total_xp_earned:session.totalXpEarned+target.xpReward, status:done?'completed':'in_progress', completed_at:done?new Date().toISOString():null }).eq("id",session.id).select("*").single(); if(error) throw error; return map(data);
}
