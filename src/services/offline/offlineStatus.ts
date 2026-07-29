import AsyncStorage from "@react-native-async-storage/async-storage";
import { OfflineStatus } from "../../domain/offline";
import { listCachedMissions } from "./missionCache";
import { isDeviceOnline } from "./networkStatus";
import { listSyncOperations } from "./syncQueue";
import { offlineStorageKeys } from "./offlineStorageKeys";

export async function getOfflineStatus(): Promise<OfflineStatus> {
  const [isOnline, cached, queue, metadataRaw] =
    await Promise.all([
      isDeviceOnline(),
      listCachedMissions(),
      listSyncOperations(),
      AsyncStorage.getItem(
        offlineStorageKeys.syncMetadata
      ),
    ]);

  const metadata = metadataRaw
    ? JSON.parse(metadataRaw)
    : {};

  return {
    isOnline,
    cachedMissionCount: cached.length,
    pendingSyncCount: queue.filter(
      (item) =>
        item.status === "pending" ||
        item.status === "syncing"
    ).length,
    failedSyncCount: queue.filter(
      (item) =>
        item.status === "failed" ||
        item.status === "conflict"
    ).length,
    lastSuccessfulSyncAt:
      metadata.lastSuccessfulSyncAt,
  };
}
