import {
  ConversationMessage,
  ConversationSession,
  ConversationSessionStatus,
} from "../../domain/conversation";
import { supabase } from "../supabase/client";

interface SessionRow {
  id: string;
  learner_id: string;
  mission_id: string | null;
  scenario_id: string | null;
  language: "en" | "es";
  status: ConversationSessionStatus;
  started_at: string;
  completed_at: string | null;
  turn_count: number;
  summary: string | null;
  overall_score: number | null;
}

interface MessageRow {
  id: string;
  session_id: string;
  role: "learner" | "assistant" | "system";
  content: string;
  sequence: number;
  created_at: string;
}

function mapSession(row: SessionRow): ConversationSession {
  return {
    id: row.id,
    learnerId: row.learner_id,
    missionId: row.mission_id ?? undefined,
    scenarioId: row.scenario_id ?? undefined,
    language: row.language,
    status: row.status,
    startedAt: row.started_at,
    completedAt: row.completed_at ?? undefined,
    turnCount: row.turn_count,
    summary: row.summary ?? undefined,
    overallScore: row.overall_score ?? undefined,
  };
}

function mapMessage(row: MessageRow): ConversationMessage {
  return {
    id: row.id,
    sessionId: row.session_id,
    role: row.role,
    content: row.content,
    sequence: row.sequence,
    createdAt: row.created_at,
  };
}

export async function createConversationSession(input: {
  learnerId: string;
  missionId?: string;
  scenarioId?: string;
  language: "en" | "es";
}): Promise<ConversationSession> {
  const { data, error } = await supabase
    .from("conversation_sessions")
    .insert({
      learner_id: input.learnerId,
      mission_id: input.missionId ?? null,
      scenario_id: input.scenarioId ?? null,
      language: input.language,
      status: "active",
    })
    .select("*")
    .single<SessionRow>();

  if (error) throw error;
  return mapSession(data);
}

export async function listConversationMessages(
  sessionId: string
): Promise<ConversationMessage[]> {
  const { data, error } = await supabase
    .from("conversation_messages")
    .select("*")
    .eq("session_id", sessionId)
    .order("sequence", { ascending: true });

  if (error) throw error;
  return (data as MessageRow[]).map(mapMessage);
}

export async function appendConversationMessage(input: {
  sessionId: string;
  role: ConversationMessage["role"];
  content: string;
  sequence: number;
}): Promise<ConversationMessage> {
  const { data, error } = await supabase
    .from("conversation_messages")
    .insert({
      session_id: input.sessionId,
      role: input.role,
      content: input.content.trim(),
      sequence: input.sequence,
    })
    .select("*")
    .single<MessageRow>();

  if (error) throw error;

  await supabase
    .from("conversation_sessions")
    .update({
      turn_count: input.sequence,
      updated_at: new Date().toISOString(),
    })
    .eq("id", input.sessionId);

  return mapMessage(data);
}

export async function completeConversationSession(
  sessionId: string,
  summary: string,
  overallScore: number
): Promise<void> {
  const { error } = await supabase
    .from("conversation_sessions")
    .update({
      status: "completed",
      summary,
      overall_score: overallScore,
      completed_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    })
    .eq("id", sessionId);

  if (error) throw error;
}
