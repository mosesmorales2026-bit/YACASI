import { useCallback, useEffect, useState } from "react";
import {
  AccountDeletionRequest,
  SupportTicket,
  SupportTicketType,
} from "../domain/support";
import { useAuth } from "../providers/AuthProvider";
import {
  cancelDeletionRequest,
  getLatestDeletionRequest,
  listSupportTickets,
} from "../services/support/supportRepository";
import {
  requestAccountDeletion,
  submitSupportRequest,
} from "../services/support/supportOrchestrator";

export function useSupportCenter() {
  const { learner } = useAuth();
  const [tickets, setTickets] =
    useState<SupportTicket[]>([]);
  const [deletionRequest, setDeletionRequest] =
    useState<AccountDeletionRequest | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const refresh = useCallback(async () => {
    if (!learner) {
      setTickets([]);
      setDeletionRequest(null);
      setIsLoading(false);
      return;
    }

    setIsLoading(true);
    try {
      const [nextTickets, nextDeletion] =
        await Promise.all([
          listSupportTickets(learner.id),
          getLatestDeletionRequest(learner.id),
        ]);
      setTickets(nextTickets);
      setDeletionRequest(nextDeletion);
    } finally {
      setIsLoading(false);
    }
  }, [learner]);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const submitTicket = useCallback(
    async (input: {
      anonymousId: string;
      appVersion: string;
      platform?: "ios" | "android" | "web";
      type: SupportTicketType;
      subject: string;
      message: string;
      includeDiagnostics: boolean;
      lastRoute?: string;
    }) => {
      if (!learner) {
        throw new Error("Learner is not authenticated.");
      }

      const created = await submitSupportRequest({
        learnerId: learner.id,
        ...input,
      });
      await refresh();
      return created;
    },
    [learner, refresh]
  );

  const requestDeletion = useCallback(
    async (reason?: string) => {
      if (!learner) {
        throw new Error("Learner is not authenticated.");
      }
      const created = await requestAccountDeletion({
        learnerId: learner.id,
        reason,
      });
      setDeletionRequest(created);
      return created;
    },
    [learner]
  );

  const cancelDeletion = useCallback(async () => {
    if (!deletionRequest) return;
    await cancelDeletionRequest(deletionRequest.id);
    await refresh();
  }, [deletionRequest, refresh]);

  return {
    tickets,
    deletionRequest,
    isLoading,
    refresh,
    submitTicket,
    requestDeletion,
    cancelDeletion,
  };
}
