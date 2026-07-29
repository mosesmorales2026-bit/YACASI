import { useCallback, useEffect, useState } from "react";
import { OfflineStatus } from "../domain/offline";
import {
  clearMissionCache,
  listCachedMissions,
  removeCachedMission,
} from "../services/offline/missionCache";
import { getOfflineStatus } from "../services/offline/offlineStatus";

export function useOfflineManager() {
  const [status, setStatus] =
    useState<OfflineStatus | null>(null);
  const [cachedMissions, setCachedMissions] =
    useState<
      {
        missionId: string;
        sequence: number;
        version: string;
        language: "en" | "es";
        downloadedAt: string;
      }[]
    >([]);
  const [isLoading, setIsLoading] = useState(true);

  const refresh = useCallback(async () => {
    setIsLoading(true);
    try {
      const [nextStatus, missions] =
        await Promise.all([
          getOfflineStatus(),
          listCachedMissions(),
        ]);
      setStatus(nextStatus);
      setCachedMissions(missions);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const removeMission = useCallback(
    async (missionId: string) => {
      await removeCachedMission(missionId);
      await refresh();
    },
    [refresh]
  );

  const clearAll = useCallback(async () => {
    await clearMissionCache();
    await refresh();
  }, [refresh]);

  return {
    status,
    cachedMissions,
    isLoading,
    refresh,
    removeMission,
    clearAll,
  };
}
