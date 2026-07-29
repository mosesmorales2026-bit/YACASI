import {
  PronunciationAssessment,
  SpeechRecordingSession,
} from "../../domain/speech";
import { supabase } from "../supabase/client";

interface SpeechSessionRow {
  id: string;
  learner_id: string;
  conversation_session_id: string | null;
  mission_id: string | null;
  language: "en" | "es";
  status: SpeechRecordingSession["status"];
  local_uri: string | null;
  remote_path: string | null;
  duration_ms: number | null;
  transcript: string | null;
  confidence: number | null;
  created_at: string;
  updated_at: string;
}

function mapSession(row: SpeechSessionRow): SpeechRecordingSession {
  return {
    id: row.id,
    learnerId: row.learner_id,
    conversationSessionId:
      row.conversation_session_id ?? undefined,
    missionId: row.mission_id ?? undefined,
    language: row.language,
    status: row.status,
    localUri: row.local_uri ?? undefined,
    remotePath: row.remote_path ?? undefined,
    durationMs: row.duration_ms ?? undefined,
    transcript: row.transcript ?? undefined,
    confidence:
      row.confidence === null ? undefined : Number(row.confidence),
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

export async function createSpeechSession(input: {
  learnerId: string;
  conversationSessionId?: string;
  missionId?: string;
  language: "en" | "es";
}): Promise<SpeechRecordingSession> {
  const { data, error } = await supabase
    .from("speech_sessions")
    .insert({
      learner_id: input.learnerId,
      conversation_session_id:
        input.conversationSessionId ?? null,
      mission_id: input.missionId ?? null,
      language: input.language,
      status: "recording",
    })
    .select("*")
    .single<SpeechSessionRow>();

  if (error) throw error;
  return mapSession(data);
}

export async function markSpeechRecorded(
  sessionId: string,
  localUri: string,
  durationMs: number
): Promise<SpeechRecordingSession> {
  const { data, error } = await supabase
    .from("speech_sessions")
    .update({
      status: "recorded",
      local_uri: localUri,
      duration_ms: durationMs,
      updated_at: new Date().toISOString(),
    })
    .eq("id", sessionId)
    .select("*")
    .single<SpeechSessionRow>();

  if (error) throw error;
  return mapSession(data);
}

export async function saveTranscription(
  sessionId: string,
  transcript: string,
  confidence: number
): Promise<SpeechRecordingSession> {
  const { data, error } = await supabase
    .from("speech_sessions")
    .update({
      status: "transcribing",
      transcript,
      confidence,
      updated_at: new Date().toISOString(),
    })
    .eq("id", sessionId)
    .select("*")
    .single<SpeechSessionRow>();

  if (error) throw error;
  return mapSession(data);
}

export async function savePronunciationAssessment(
  sessionId: string,
  assessment: PronunciationAssessment
): Promise<void> {
  const { error } = await supabase
    .from("pronunciation_assessments")
    .upsert(
      {
        speech_session_id: sessionId,
        overall_score: assessment.overallScore,
        transcript: assessment.transcript,
        reference_text: assessment.referenceText ?? null,
        metrics: assessment.metrics,
        words: assessment.words,
        strongest_area: assessment.strongestArea,
        focus_area: assessment.focusArea,
        updated_at: new Date().toISOString(),
      },
      { onConflict: "speech_session_id" }
    );

  if (error) throw error;

  const { error: sessionError } = await supabase
    .from("speech_sessions")
    .update({
      status: "scored",
      updated_at: new Date().toISOString(),
    })
    .eq("id", sessionId);

  if (sessionError) throw sessionError;
}
