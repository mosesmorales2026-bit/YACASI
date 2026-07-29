import {
  ConversationMemory,
  StructuredCorrection,
} from "../../domain/conversation";
import {
  AiConversationProvider,
  ConversationContext,
} from "./aiConversationProvider";

function createCorrection(
  context: ConversationContext,
  originalText: string,
  correctedText: string,
  category: StructuredCorrection["category"],
  explanationEn: string,
  explanationEs: string,
  severity: StructuredCorrection["severity"] = 2
): StructuredCorrection {
  return {
    sessionId: context.sessionId,
    category,
    originalText,
    correctedText,
    explanation: {
      en: explanationEn,
      es: explanationEs,
    },
    severity,
    confidence: 0.92,
    tags: [category],
  };
}

function detectCorrections(
  context: ConversationContext
): StructuredCorrection[] {
  const text = context.learnerText.trim();
  const lower = text.toLocaleLowerCase();
  const corrections: StructuredCorrection[] = [];

  if (context.targetLanguage === "en") {
    if (/\bi need renew\b/i.test(text)) {
      corrections.push(
        createCorrection(
          context,
          text,
          text.replace(/i need renew/i, "I need to renew"),
          "grammar",
          "Use “need to” before a verb.",
          "Use “need to” antes de un verbo."
        )
      );
    }

    if (/\bi no have\b/i.test(text)) {
      corrections.push(
        createCorrection(
          context,
          text,
          text.replace(/i no have/i, "I do not have"),
          "grammar",
          "Use “do not have” for present-tense negatives.",
          "Use “do not have” para negar en el presente."
        )
      );
    }

    if (lower.split(/\s+/).length < 4) {
      corrections.push(
        createCorrection(
          context,
          text,
          text,
          "fluency",
          "Add one reason or detail to make the response clearer.",
          "Añada una razón o detalle para que la respuesta sea más clara.",
          1
        )
      );
    }
  }

  if (context.targetLanguage === "es") {
    if (/\byo necesito a\b/i.test(text)) {
      corrections.push(
        createCorrection(
          context,
          text,
          text.replace(/yo necesito a/i, "Yo necesito"),
          "grammar",
          "Do not use “a” between “necesito” and the noun in this structure.",
          "No use “a” entre “necesito” y el sustantivo en esta estructura."
        )
      );
    }
  }

  return corrections;
}

function deriveMemoryUpdates(
  context: ConversationContext
): ConversationMemory[] {
  const text = context.learnerText.trim();
  const updates: ConversationMemory[] = [];

  const goalMatch = text.match(/(?:my goal is|quiero aprender|mi meta es)\s+(.+)/i);
  if (goalMatch?.[1]) {
    updates.push({
      learnerId: context.learnerId,
      memoryType: "goal",
      key: "primary_language_goal",
      value: goalMatch[1].trim(),
      confidence: 0.9,
      sourceSessionId: context.sessionId,
    });
  }

  if (/work|trabajo|job/i.test(text)) {
    updates.push({
      learnerId: context.learnerId,
      memoryType: "personal_context",
      key: "work_context_relevant",
      value: "The learner frequently practices workplace communication.",
      confidence: 0.65,
      sourceSessionId: context.sessionId,
    });
  }

  return updates;
}

function assistantReply(context: ConversationContext): string {
  const memoryHint = context.memories.find(
    (memory) => memory.memoryType === "goal"
  );

  if (context.targetLanguage === "en") {
    return memoryHint
      ? `Good. Tell me one more detail that connects this situation to your goal: ${memoryHint.value}`
      : "Good. Tell me one more detail and explain what result you need.";
  }

  return memoryHint
    ? `Bien. Dígame un detalle más que conecte esta situación con su meta: ${memoryHint.value}`
    : "Bien. Dígame un detalle más y explique qué resultado necesita.";
}

export const deterministicConversationProvider: AiConversationProvider = {
  async generateTurn(context) {
    const corrections = detectCorrections(context);
    const memoryUpdates = deriveMemoryUpdates(context);

    return {
      assistantMessage: {
        id: `pending-${Date.now()}`,
        sessionId: context.sessionId,
        role: "assistant",
        content: assistantReply(context),
        sequence: context.priorMessages.length + 2,
        createdAt: new Date().toISOString(),
      },
      corrections,
      memoryUpdates,
      weaknessSignals: corrections.map((correction) => ({
        category: correction.category,
        severity: correction.severity,
        evidence: `${correction.originalText} -> ${correction.correctedText}`,
      })),
    };
  },

  async summarizeSession(messages, memories) {
    const learnerMessages = messages.filter((message) => message.role === "learner");
    const wordCount = learnerMessages.reduce(
      (sum, message) => sum + message.content.trim().split(/\s+/).filter(Boolean).length,
      0
    );
    const score = Math.max(40, Math.min(100, 55 + learnerMessages.length * 5 + Math.min(20, wordCount)));

    return {
      summary: `The learner completed ${learnerMessages.length} speaking turns and practiced ${wordCount} words.`,
      score,
      memoryUpdates: memories.filter((memory) => memory.confidence >= 0.75),
    };
  },
};
