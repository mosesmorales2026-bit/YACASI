import { useCallback, useState } from "react";
import {
  ConversationMessage,
  ConversationSession,
  StructuredCorrection,
} from "../domain/conversation";
import { useAuth } from "../providers/AuthProvider";
import {
  finishAiConversation,
  processConversationTurn,
  startAiConversation,
} from "../services/conversation/conversationOrchestrator";

export function useAiConversation() {
  const { learner } = useAuth();
  const [session, setSession] = useState<ConversationSession | null>(null);
  const [messages, setMessages] = useState<ConversationMessage[]>([]);
  const [corrections, setCorrections] = useState<StructuredCorrection[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const start = useCallback(
    async (options?: { missionId?: string; scenarioId?: string }) => {
      if (!learner) throw new Error("Learner is not authenticated.");

      setIsLoading(true);
      setError(null);

      try {
        const created = await startAiConversation({
          learnerId: learner.id,
          missionId: options?.missionId,
          scenarioId: options?.scenarioId,
          targetLanguage: learner.learningLanguage,
        });
        setSession(created);
        setMessages([]);
        setCorrections([]);
        return created;
      } catch (cause) {
        const message = cause instanceof Error ? cause.message : "Unable to start conversation.";
        setError(message);
        throw cause;
      } finally {
        setIsLoading(false);
      }
    },
    [learner]
  );

  const send = useCallback(
    async (learnerText: string) => {
      if (!learner || !session) {
        throw new Error("Conversation has not started.");
      }

      setIsLoading(true);
      setError(null);

      try {
        const result = await processConversationTurn({
          learnerId: learner.id,
          sessionId: session.id,
          learnerText,
          targetLanguage: learner.learningLanguage,
          nativeLanguage: learner.nativeLanguage,
          missionId: session.missionId,
          scenarioId: session.scenarioId,
        });

        setMessages((current) => [
          ...current,
          result.learnerMessage,
          result.assistantMessage,
        ]);
        setCorrections((current) => [...current, ...result.corrections]);

        return result;
      } catch (cause) {
        const message = cause instanceof Error ? cause.message : "Unable to send message.";
        setError(message);
        throw cause;
      } finally {
        setIsLoading(false);
      }
    },
    [learner, session]
  );

  const finish = useCallback(async () => {
    if (!learner || !session) throw new Error("Conversation has not started.");

    setIsLoading(true);
    try {
      const result = await finishAiConversation({
        learnerId: learner.id,
        sessionId: session.id,
      });
      setSession({
        ...session,
        status: "completed",
        completedAt: new Date().toISOString(),
        summary: result.summary,
        overallScore: result.score,
      });
      return result;
    } finally {
      setIsLoading(false);
    }
  }, [learner, session]);

  return {
    session,
    messages,
    corrections,
    isLoading,
    error,
    start,
    send,
    finish,
  };
}
