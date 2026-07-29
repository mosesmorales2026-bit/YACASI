import {
  PronunciationAssessment,
  TranscriptionResult,
} from "../../domain/speech";

export interface TranscriptionRequest {
  audioUri: string;
  language: "en" | "es";
  durationMs?: number;
}

export interface PronunciationRequest {
  transcript: string;
  language: "en" | "es";
  referenceText?: string;
  durationMs?: number;
}

export interface SpeechProvider {
  transcribe(
    request: TranscriptionRequest
  ): Promise<TranscriptionResult>;

  assessPronunciation(
    request: PronunciationRequest
  ): Promise<PronunciationAssessment>;
}
