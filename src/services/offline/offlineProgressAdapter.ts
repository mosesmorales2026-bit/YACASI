import { enqueueSyncOperation } from "./syncQueue";
import { isDeviceOnline } from "./networkStatus";

export interface OnlineProgressWriter {
  saveMissionProgress(input: {
    learnerId: string;
    missionId: string;
    payload: unknown;
  }): Promise<void>;
}

export async function saveMissionProgressOfflineFirst(input: {
  learnerId: string;
  missionId: string;
  payload: unknown;
  onlineWriter: OnlineProgressWriter;
}) {
  const online = await isDeviceOnline();

  if (online) {
    try {
      await input.onlineWriter.saveMissionProgress({
        learnerId: input.learnerId,
        missionId: input.missionId,
        payload: input.payload,
      });
      return {
        storedOffline: false,
        queued: false,
      };
    } catch {
      // Fall through to durable local queue.
    }
  }

  await enqueueSyncOperation({
    learnerId: input.learnerId,
    operationType: "mission_progress",
    entityId: input.missionId,
    payload: input.payload,
  });

  return {
    storedOffline: true,
    queued: true,
  };
}
