import {
  ConversationMemory,
  ConversationMessage,
  ConversationTurnResult,
} from "../../domain/conversation";

export interface ConversationContext {
  learnerId: string;
  sessionId: string;
  missionId?: string;
  scenarioId?: string;
  targetLanguage: "en" | "es";
  nativeLanguage: "en" | "es";
  priorMessages: ConversationMessage[];
  memories: ConversationMemory[];
  learnerText: string;
}

export interface AiConversationProvider {
  generateTurn(context: ConversationContext): Promise<ConversationTurnResult>;
  summarizeSession(
    messages: ConversationMessage[],
    memories: ConversationMemory[]
  ): Promise<{
    summary: string;
    score: number;
    memoryUpdates: ConversationMemory[];
  }>;
}
