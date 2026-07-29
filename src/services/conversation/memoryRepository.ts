import { ConversationMemory } from "../../domain/conversation";
import { supabase } from "../supabase/client";

export async function listConversationMemories(
  learnerId: string,
  limit = 20
): Promise<ConversationMemory[]> {
  const { data, error } = await supabase
    .from("conversation_memories")
    .select("*")
    .eq("learner_id", learnerId)
    .order("confidence", { ascending: false })
    .order("updated_at", { ascending: false })
    .limit(limit);

  if (error) throw error;

  return (data ?? []).map((row) => ({
    id: row.id,
    learnerId: row.learner_id,
    memoryType: row.memory_type,
    key: row.key,
    value: row.value,
    confidence: Number(row.confidence),
    sourceSessionId: row.source_session_id ?? undefined,
    lastUsedAt: row.last_used_at ?? undefined,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  }));
}

export async function upsertConversationMemories(
  memories: ConversationMemory[]
): Promise<void> {
  if (!memories.length) return;

  const rows = memories.map((memory) => ({
    learner_id: memory.learnerId,
    memory_type: memory.memoryType,
    key: memory.key,
    value: memory.value,
    confidence: memory.confidence,
    source_session_id: memory.sourceSessionId ?? null,
    updated_at: new Date().toISOString(),
  }));

  const { error } = await supabase
    .from("conversation_memories")
    .upsert(rows, {
      onConflict: "learner_id,memory_type,key",
    });

  if (error) throw error;
}

export async function markMemoriesUsed(memoryIds: string[]): Promise<void> {
  if (!memoryIds.length) return;

  const { error } = await supabase
    .from("conversation_memories")
    .update({
      last_used_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    })
    .in("id", memoryIds);

  if (error) throw error;
}
