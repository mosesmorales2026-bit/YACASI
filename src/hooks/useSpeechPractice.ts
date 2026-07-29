import { useCallback, useState } from "react";
import {
  PronunciationAssessment,
  SpeechRecordingSession,
  TranscriptionResult,
} from "../domain/speech";
import { useAuth } from "../providers/AuthProvider";
import {
  beginSpeechPractice,
  completeSpeechPractice,
} from "../services/speech/speechOrchestrator";
import { ActiveRecording } from "../services/speech/audioRecorder";

export function useSpeechPractice() {
  const { learner } = useAuth();
  const [session, setSession] =
    useState<SpeechRecordingSession | null>(null);
  const [activeRecording, setActiveRecording] =
    useState<ActiveRecording | null>(null);
  const [transcription, setTranscription] =
    useState<TranscriptionResult | null>(null);
  const [assessment, setAssessment] =
    useState<PronunciationAssessment | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const start = useCallback(
    async (options?: {
      conversationSessionId?: string;
      missionId?: string;
    }) => {
      if (!learner) {
        throw new Error("Learner is not authenticated.");
      }

      setIsLoading(true);
      setError(null);

      try {
        const result = await beginSpeechPractice({
          learnerId: learner.id,
          language: learner.learningLanguage,
          conversationSessionId:
            options?.conversationSessionId,
          missionId: options?.missionId,
        });

        setSession(result.session);
        setActiveRecording(result.activeRecording);
        setAssessment(null);
        setTranscription(null);

        return result.session;
      } catch (cause) {
        const message =
          cause instanceof Error
            ? cause.message
            : "Unable to start recording.";
        setError(message);
        throw cause;
      } finally {
        setIsLoading(false);
      }
    },
    [learner]
  );

  const stop = useCallback(
    async (referenceText?: string) => {
      if (!learner || !session || !activeRecording) {
        throw new Error("No recording is active.");
      }

      setIsLoading(true);
      setError(null);

      try {
        const result = await completeSpeechPractice({
          learnerId: learner.id,
          sessionId: session.id,
          activeRecording,
          language: learner.learningLanguage,
          referenceText,
        });

        setSession({
          ...session,
          status: "scored",
          localUri: result.recording.uri,
          durationMs: result.recording.durationMs,
          transcript: result.transcription.transcript,
          confidence: result.transcription.confidence,
          updatedAt: new Date().toISOString(),
        });
        setActiveRecording(null);
        setTranscription(result.transcription);
        setAssessment(result.assessment);

        return result;
      } catch (cause) {
        const message =
          cause instanceof Error
            ? cause.message
            : "Unable to score recording.";
        setError(message);
        throw cause;
      } finally {
        setIsLoading(false);
      }
    },
    [learner, session, activeRecording]
  );

  return {
    session,
    transcription,
    assessment,
    isRecording: Boolean(activeRecording),
    isLoading,
    error,
    start,
    stop,
  };
}
