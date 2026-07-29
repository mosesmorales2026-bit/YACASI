import * as Speech from "expo-speech";
import { VoiceProvider, VoiceSpeakOptions } from "./types";

const DEFAULT_SPANISH_LANGUAGE = "es-MX";

async function findSpanishVoice(): Promise<string | undefined> {
  try {
    const voices = await Speech.getAvailableVoicesAsync();

    const preferred =
      voices.find(
        (voice) =>
          voice.language?.toLowerCase() ===
          DEFAULT_SPANISH_LANGUAGE.toLowerCase()
      ) ??
      voices.find((voice) =>
        voice.language?.toLowerCase().startsWith("es")
      );

    return preferred?.identifier;
  } catch {
    return undefined;
  }
}

export const deviceTtsProvider: VoiceProvider = {
  async speak(text: string, options: VoiceSpeakOptions = {}) {
    const trimmed = text.trim();
    if (!trimmed) return;

    await Speech.stop();

    const voiceId = options.voiceId ?? (await findSpanishVoice());

    return new Promise<void>((resolve, reject) => {
      Speech.speak(trimmed, {
        language: options.language ?? DEFAULT_SPANISH_LANGUAGE,
        rate: options.rate ?? 0.92,
        pitch: options.pitch ?? 1.0,
        voice: voiceId,
        onDone: () => resolve(),
        onStopped: () => resolve(),
        onError: (error) => reject(error),
      });
    });
  },

  async stop() {
    await Speech.stop();
  },

  async isSpeaking() {
    return Speech.isSpeakingAsync();
  },
};
