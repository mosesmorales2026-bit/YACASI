import {
  AiConversationRequest,
  AiConversationResponse,
} from "./types";

const SUPABASE_URL = process.env.EXPO_PUBLIC_SUPABASE_URL;
const SUPABASE_ANON_KEY = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY;

export function isRemoteAiConfigured(): boolean {
  return Boolean(SUPABASE_URL && SUPABASE_ANON_KEY);
}

export async function generateCharacterResponse(
  request: AiConversationRequest
): Promise<AiConversationResponse> {
  if (!SUPABASE_URL || !SUPABASE_ANON_KEY) {
    throw new Error("Remote AI is not configured.");
  }

  const response = await fetch(
    `${SUPABASE_URL}/functions/v1/yacasi-ai`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
        apikey: SUPABASE_ANON_KEY,
      },
      body: JSON.stringify(request),
    }
  );

  if (!response.ok) {
    const details = await response.text();
    throw new Error(
      `YACASI AI request failed (${response.status}): ${details}`
    );
  }

  const data = (await response.json()) as AiConversationResponse;

  if (!data.reply?.trim()) {
    throw new Error("YACASI AI returned an empty reply.");
  }

  return data;
}
