import { useCallback, useEffect, useState } from "react";
import { NotificationPreferences } from "../domain/notifications";
import { useAuth } from "../providers/AuthProvider";
import {
  getNotificationPreferences,
  saveNotificationPreferences,
} from "../services/notifications/notificationPreferencesRepository";

export function useNotificationPreferences() {
  const { learner } = useAuth();
  const [preferences, setPreferences] =
    useState<NotificationPreferences | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    if (!learner) {
      setPreferences(null);
      setIsLoading(false);
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      setPreferences(
        await getNotificationPreferences(learner.id)
      );
    } catch (cause) {
      setError(
        cause instanceof Error
          ? cause.message
          : "Unable to load notification preferences."
      );
    } finally {
      setIsLoading(false);
    }
  }, [learner]);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const save = useCallback(
    async (
      next: NotificationPreferences
    ): Promise<NotificationPreferences> => {
      setIsLoading(true);
      try {
        const saved =
          await saveNotificationPreferences(next);
        setPreferences(saved);
        return saved;
      } finally {
        setIsLoading(false);
      }
    },
    []
  );

  return {
    preferences,
    isLoading,
    error,
    refresh,
    save,
  };
}
