import { Platform } from "react-native";

export type TranscriptionResponse = { text: string; source: "ai"; provider?: string; model?: string };
const SUPABASE_URL = process.env.EXPO_PUBLIC_SUPABASE_URL;
const SUPABASE_ANON_KEY = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY;

export function isRemoteTranscriptionConfigured(): boolean {
  return Boolean(SUPABASE_URL && SUPABASE_ANON_KEY);
}

export async function transcribeAudio(uri: string): Promise<TranscriptionResponse> {
  if (!SUPABASE_URL || !SUPABASE_ANON_KEY) throw new Error("Remote transcription is not configured.");
  const form = new FormData();
  if (Platform.OS === "web") {
    const response = await fetch(uri);
    form.append("file", await response.blob(), "yacasi-recording.webm");
  } else {
    form.append("file", { uri, name: "yacasi-recording.m4a", type: "audio/mp4" } as any);
  }
  form.append("language", "es");
  const response = await fetch(`${SUPABASE_URL}/functions/v1/yacasi-transcribe`, {
    method: "POST",
    headers: { Authorization: `Bearer ${SUPABASE_ANON_KEY}`, apikey: SUPABASE_ANON_KEY },
    body: form,
  });
  if (!response.ok) throw new Error(`Transcription failed (${response.status}): ${await response.text()}`);
  const data = (await response.json()) as TranscriptionResponse;
  if (!data.text?.trim()) throw new Error("No transcription returned.");
  return data;
}
