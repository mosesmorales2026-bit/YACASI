import {
  ConversationMemorySummary,
  LearnerMemory,
} from "../domain/personalization";
import {
  classifyMemorySensitivity,
  defaultMemoryExpiration,
  shouldPersistMemory,
} from "./memoryPolicy";

export interface ConversationTurn {
  speaker: "learner" | "tutor";
  text: string;
  timestamp: string;
}

export function buildConversationSummary(input: {
  learnerId: string;
  conversationId: string;
  turns: ConversationTurn[];
  newVocabulary: string[];
  recurringErrors: string[];
  confidenceSignals: string[];
  candidateMemories: Array<{
    category: LearnerMemory["category"];
    content: string;
    confidence: number;
    source: string;
  }>;
}): ConversationMemorySummary {
  const learnerTurns = input.turns.filter(
    (turn) => turn.speaker === "learner"
  );

  const summary =
    learnerTurns.length > 0
      ? `Learner completed ${learnerTurns.length} spoken or written turns.`
      : "No learner turns were recorded.";

  const durableMemories = input.candidateMemories
    .map((candidate, index): LearnerMemory => {
      const sensitivity =
        classifyMemorySensitivity(
          candidate.content
        );

      return {
        id: `${input.conversationId}:memory:${index}`,
        learnerId: input.learnerId,
        category: candidate.category,
        content: candidate.content,
        sensitivity,
        confidence: candidate.confidence,
        source: candidate.source,
        expiresAt: defaultMemoryExpiration(
          candidate.category
        ),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
    })
    .filter(shouldPersistMemory);

  return {
    learnerId: input.learnerId,
    conversationId: input.conversationId,
    summary,
    newVocabulary: input.newVocabulary,
    recurringErrors: input.recurringErrors,
    confidenceSignals: input.confidenceSignals,
    durableMemories,
    generatedAt: new Date().toISOString(),
  };
}
