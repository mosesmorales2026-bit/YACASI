import { ConversationSession } from "../../domain/conversation";
import { requestAiConversationStart } from "../subscription/usageGate";
import { deterministicConversationProvider } from "./deterministicConversationProvider";
import {
  appendConversationMessage,
  completeConversationSession,
  createConversationSession,
  listConversationMessages,
} from "./conversationRepository";
import { saveStructuredCorrections } from "./correctionRepository";
import {
  listConversationMemories,
  markMemoriesUsed,
  upsertConversationMemories,
} from "./memoryRepository";
import { recordConversationWeaknessSignals } from "./weaknessBridge";

export async function startAiConversation(input: {
  learnerId: string;
  missionId?: string;
  scenarioId?: string;
  targetLanguage: "en" | "es";
}): Promise<ConversationSession> {
  const access = await requestAiConversationStart(input.learnerId);
  if (!access.allowed) {
    throw new Error(access.reason);
  }

  return createConversationSession({
    learnerId: input.learnerId,
    missionId: input.missionId,
    scenarioId: input.scenarioId,
    language: input.targetLanguage,
  });
}

export async function processConversationTurn(input: {
  learnerId: string;
  sessionId: string;
  learnerText: string;
  targetLanguage: "en" | "es";
  nativeLanguage: "en" | "es";
  missionId?: string;
  scenarioId?: string;
}) {
  const priorMessages = await listConversationMessages(input.sessionId);
  const memories = await listConversationMemories(input.learnerId);

  const learnerMessage = await appendConversationMessage({
    sessionId: input.sessionId,
    role: "learner",
    content: input.learnerText,
    sequence: priorMessages.length + 1,
  });

  const result = await deterministicConversationProvider.generateTurn({
    learnerId: input.learnerId,
    sessionId: input.sessionId,
    missionId: input.missionId,
    scenarioId: input.scenarioId,
    targetLanguage: input.targetLanguage,
    nativeLanguage: input.nativeLanguage,
    priorMessages: [...priorMessages, learnerMessage],
    memories,
    learnerText: input.learnerText,
  });

  const assistantMessage = await appendConversationMessage({
    sessionId: input.sessionId,
    role: "assistant",
    content: result.assistantMessage.content,
    sequence: priorMessages.length + 2,
  });

  const correctionsWithMessage = result.corrections.map((correction) => ({
    ...correction,
    messageId: learnerMessage.id,
  }));

  await Promise.all([
    saveStructuredCorrections(correctionsWithMessage),
    upsertConversationMemories(result.memoryUpdates),
    recordConversationWeaknessSignals(input.learnerId, result.weaknessSignals),
    markMemoriesUsed(memories.flatMap((memory) => memory.id ? [memory.id] : [])),
  ]);

  return {
    learnerMessage,
    assistantMessage,
    corrections: correctionsWithMessage,
    memoryUpdates: result.memoryUpdates,
  };
}

export async function finishAiConversation(input: {
  learnerId: string;
  sessionId: string;
}) {
  const [messages, memories] = await Promise.all([
    listConversationMessages(input.sessionId),
    listConversationMemories(input.learnerId),
  ]);

  const result = await deterministicConversationProvider.summarizeSession(
    messages,
    memories
  );

  await Promise.all([
    completeConversationSession(
      input.sessionId,
      result.summary,
      result.score
    ),
    upsertConversationMemories(
      result.memoryUpdates.map((memory) => ({
        ...memory,
        learnerId: input.learnerId,
        sourceSessionId: input.sessionId,
      }))
    ),
  ]);

  return result;
}
