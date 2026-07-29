import { processConversationTurn } from "../conversation/conversationOrchestrator";
import { completeSpeechPractice } from "./speechOrchestrator";
import { ActiveRecording } from "./audioRecorder";

export async function sendRecordedConversationTurn(input: {
  learnerId: string;
  speechSessionId: string;
  conversationSessionId: string;
  activeRecording: ActiveRecording;
  targetLanguage: "en" | "es";
  nativeLanguage: "en" | "es";
  missionId?: string;
  scenarioId?: string;
}) {
  const speech = await completeSpeechPractice({
    learnerId: input.learnerId,
    sessionId: input.speechSessionId,
    activeRecording: input.activeRecording,
    language: input.targetLanguage,
  });

  const conversation = await processConversationTurn({
    learnerId: input.learnerId,
    sessionId: input.conversationSessionId,
    learnerText: speech.transcription.transcript,
    targetLanguage: input.targetLanguage,
    nativeLanguage: input.nativeLanguage,
    missionId: input.missionId,
    scenarioId: input.scenarioId,
  });

  return {
    speech,
    conversation,
  };
}
