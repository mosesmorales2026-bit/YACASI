import { StructuredCorrection } from "../../domain/conversation";
import { supabase } from "../supabase/client";

export async function saveStructuredCorrections(
  corrections: StructuredCorrection[]
): Promise<void> {
  if (!corrections.length) return;

  const rows = corrections.map((correction) => ({
    session_id: correction.sessionId,
    message_id: correction.messageId ?? null,
    category: correction.category,
    original_text: correction.originalText,
    corrected_text: correction.correctedText,
    explanation: correction.explanation,
    severity: correction.severity,
    confidence: correction.confidence,
    tags: correction.tags,
  }));

  const { error } = await supabase
    .from("conversation_corrections")
    .insert(rows);

  if (error) throw error;
}

export async function listSessionCorrections(
  sessionId: string
): Promise<StructuredCorrection[]> {
  const { data, error } = await supabase
    .from("conversation_corrections")
    .select("*")
    .eq("session_id", sessionId)
    .order("created_at", { ascending: true });

  if (error) throw error;

  return (data ?? []).map((row) => ({
    id: row.id,
    sessionId: row.session_id,
    messageId: row.message_id ?? undefined,
    category: row.category,
    originalText: row.original_text,
    correctedText: row.corrected_text,
    explanation: row.explanation,
    severity: row.severity,
    confidence: Number(row.confidence),
    tags: row.tags ?? [],
  }));
}
