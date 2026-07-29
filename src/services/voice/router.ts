import { deviceTtsProvider } from "./deviceTts";
import { VoiceSpeakOptions } from "./types";

/**
 * YACASI Voice Router
 *
 * Alpha 0.1 uses free on-device TTS.
 * Future premium/cloud voice providers can be introduced here without
 * changing the conversation screen.
 */
export async function speakCharacter(
  text: string,
  options: VoiceSpeakOptions = {}
) {
  return deviceTtsProvider.speak(text, options);
}

export async function stopCharacterVoice() {
  return deviceTtsProvider.stop();
}

export async function isCharacterSpeaking() {
  return deviceTtsProvider.isSpeaking();
}
