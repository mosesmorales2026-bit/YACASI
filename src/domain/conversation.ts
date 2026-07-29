import { SupportedLanguage } from "./product";

export type ConversationRole = "learner" | "assistant" | "system";
export type ConversationSessionStatus = "active" | "completed" | "abandoned";

export interface ConversationSession {
  id: string;
  learnerId: string;
  missionId?: string;
  scenarioId?: string;
  language: SupportedLanguage;
  status: ConversationSessionStatus;
  startedAt: string;
  completedAt?: string;
  turnCount: number;
  summary?: string;
  overallScore?: number;
}

export interface ConversationMessage {
  id: string;
  sessionId: string;
  role: ConversationRole;
  content: string;
  sequence: number;
  createdAt: string;
}

export type CorrectionCategory =
  | "grammar"
  | "vocabulary"
  | "pronunciation"
  | "fluency"
  | "task_completion"
  | "register";

export interface StructuredCorrection {
  id?: string;
  sessionId: string;
  messageId?: string;
  category: CorrectionCategory;
  originalText: string;
  correctedText: string;
  explanation: {
    en: string;
    es: string;
  };
  severity: 1 | 2 | 3 | 4 | 5;
  confidence: number;
  tags: string[];
}

export interface ConversationMemory {
  id?: string;
  learnerId: string;
  memoryType:
    | "preference"
    | "goal"
    | "recurring_error"
    | "known_strength"
    | "personal_context"
    | "conversation_summary";
  key: string;
  value: string;
  confidence: number;
  sourceSessionId?: string;
  lastUsedAt?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface ConversationTurnResult {
  assistantMessage: ConversationMessage;
  corrections: StructuredCorrection[];
  memoryUpdates: ConversationMemory[];
  weaknessSignals: {
    category: string;
    severity: number;
    evidence: string;
  }[];
}
