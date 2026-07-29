export const offlineStorageKeys = {
  missionIndex: "yacasi:offline:mission-index",
  missionPrefix: "yacasi:offline:mission:",
  syncQueue: "yacasi:offline:sync-queue",
  syncMetadata: "yacasi:offline:sync-metadata",
};

export function missionStorageKey(missionId: string): string {
  return `${offlineStorageKeys.missionPrefix}${missionId}`;
}
