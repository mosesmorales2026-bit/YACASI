export type SpeechSessionStatus =
  | "recording"
  | "recorded"
  | "transcribing"
  | "scored"
  | "failed";

export interface SpeechRecordingSession {
  id: string;
  learnerId: string;
  conversationSessionId?: string;
  missionId?: string;
  language: "en" | "es";
  status: SpeechSessionStatus;
  localUri?: string;
  remotePath?: string;
  durationMs?: number;
  transcript?: string;
  confidence?: number;
  createdAt: string;
  updatedAt: string;
}

export interface PronunciationMetric {
  name:
    | "accuracy"
    | "fluency"
    | "completeness"
    | "prosody"
    | "pace";
  score: number;
  feedback: {
    en: string;
    es: string;
  };
}

export interface WordPronunciationScore {
  word: string;
  expected?: string;
  score: number;
  issue?: "omission" | "substitution" | "stress" | "sound" | "pace";
}

export interface PronunciationAssessment {
  overallScore: number;
  transcript: string;
  referenceText?: string;
  metrics: PronunciationMetric[];
  words: WordPronunciationScore[];
  strongestArea: string;
  focusArea: string;
}

export interface TranscriptionResult {
  transcript: string;
  language: "en" | "es";
  confidence: number;
  durationMs?: number;
}
