export type VoiceSpeakOptions = {
  language?: string;
  rate?: number;
  pitch?: number;
  voiceId?: string;
};

export type VoiceState = {
  isSpeaking: boolean;
};

export interface VoiceProvider {
  speak(text: string, options?: VoiceSpeakOptions): Promise<void>;
  stop(): Promise<void>;
  isSpeaking(): Promise<boolean>;
}
