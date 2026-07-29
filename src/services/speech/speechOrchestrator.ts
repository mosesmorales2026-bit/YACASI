import { ActiveRecording, startRecording, stopRecording } from "./audioRecorder";
import { deterministicSpeechProvider } from "./deterministicSpeechProvider";
import {
  createSpeechSession,
  markSpeechRecorded,
  savePronunciationAssessment,
  saveTranscription,
} from "./speechRepository";
import { recordConversationWeaknessSignals } from "../conversation/weaknessBridge";

export async function beginSpeechPractice(input: {
  learnerId: string;
  language: "en" | "es";
  conversationSessionId?: string;
  missionId?: string;
}) {
  const [session, activeRecording] = await Promise.all([
    createSpeechSession(input),
    startRecording(),
  ]);

  return {
    session,
    activeRecording,
  };
}

export async function completeSpeechPractice(input: {
  learnerId: string;
  sessionId: string;
  activeRecording: ActiveRecording;
  language: "en" | "es";
  referenceText?: string;
}) {
  const recording = await stopRecording(input.activeRecording);

  await markSpeechRecorded(
    input.sessionId,
    recording.uri,
    recording.durationMs
  );

  const transcription =
    await deterministicSpeechProvider.transcribe({
      audioUri: recording.uri,
      language: input.language,
      durationMs: recording.durationMs,
    });

  await saveTranscription(
    input.sessionId,
    transcription.transcript,
    transcription.confidence
  );

  const assessment =
    await deterministicSpeechProvider.assessPronunciation({
      transcript: transcription.transcript,
      language: input.language,
      referenceText: input.referenceText,
      durationMs: recording.durationMs,
    });

  await savePronunciationAssessment(
    input.sessionId,
    assessment
  );

  const lowMetrics = assessment.metrics.filter(
    (metric) => metric.score < 70
  );

  await recordConversationWeaknessSignals(
    input.learnerId,
    lowMetrics.map((metric) => ({
      category:
        metric.name === "accuracy" ||
        metric.name === "prosody" ||
        metric.name === "pace"
          ? "pronunciation"
          : metric.name,
      severity: metric.score < 50 ? 4 : 3,
      evidence: `${metric.name}: ${metric.score}`,
    }))
  );

  return {
    recording,
    transcription,
    assessment,
  };
}
