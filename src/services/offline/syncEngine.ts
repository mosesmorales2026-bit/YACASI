import AsyncStorage from "@react-native-async-storage/async-storage";
import { SyncOperation } from "../../domain/offline";
import { isDeviceOnline } from "./networkStatus";
import {
  clearCompletedOperations,
  listSyncOperations,
  updateSyncOperation,
} from "./syncQueue";
import {
  mergeMissionProgress,
  resolveSyncConflict,
} from "./conflictResolver";
import { offlineStorageKeys } from "./offlineStorageKeys";

export interface SyncTransportResult {
  success: boolean;
  conflict?: boolean;
  remotePayload?: unknown;
  remoteUpdatedAt?: string;
  serverVersion?: string;
  error?: string;
}

export interface SyncTransport {
  push(
    operation: SyncOperation
  ): Promise<SyncTransportResult>;
}

function backoffMinutes(attempts: number): number {
  return Math.min(60, Math.pow(2, attempts));
}

export async function processSyncQueue(
  transport: SyncTransport
): Promise<{
  processed: number;
  completed: number;
  failed: number;
  conflicts: number;
}> {
  const online = await isDeviceOnline();
  if (!online) {
    return {
      processed: 0,
      completed: 0,
      failed: 0,
      conflicts: 0,
    };
  }

  const queue = await listSyncOperations();
  let completed = 0;
  let failed = 0;
  let conflicts = 0;
  let processed = 0;

  for (const operation of queue) {
    if (operation.status === "completed") continue;
    if (
      operation.nextAttemptAt &&
      new Date(operation.nextAttemptAt).getTime() >
        Date.now()
    ) {
      continue;
    }

    processed += 1;
    await updateSyncOperation(operation.id, {
      status: "syncing",
    });

    try {
      const result = await transport.push(operation);

      if (result.conflict) {
        conflicts += 1;
        const resolution = resolveSyncConflict({
          operation,
          remotePayload: result.remotePayload,
          remoteUpdatedAt: result.remoteUpdatedAt,
        });

        if (
          resolution.resolution === "merged" &&
          operation.operationType === "mission_progress"
        ) {
          const mergedPayload = mergeMissionProgress(
            operation.payload,
            result.remotePayload
          );
          await updateSyncOperation(operation.id, {
            payload: mergedPayload,
            status: "pending",
            attempts: operation.attempts + 1,
            serverVersion: result.serverVersion,
            lastError: "Conflict merged; retry scheduled.",
          });
        } else if (
          resolution.resolution === "remote_wins"
        ) {
          await updateSyncOperation(operation.id, {
            status: "completed",
            serverVersion: result.serverVersion,
          });
          completed += 1;
        } else {
          await updateSyncOperation(operation.id, {
            status: "conflict",
            attempts: operation.attempts + 1,
            serverVersion: result.serverVersion,
          });
        }
        continue;
      }

      if (result.success) {
        await updateSyncOperation(operation.id, {
          status: "completed",
          serverVersion: result.serverVersion,
          lastError: undefined,
        });
        completed += 1;
        continue;
      }

      throw new Error(
        result.error ?? "Synchronization failed."
      );
    } catch (error) {
      failed += 1;
      const attempts = operation.attempts + 1;
      const nextAttempt = new Date(
        Date.now() + backoffMinutes(attempts) * 60000
      ).toISOString();

      await updateSyncOperation(operation.id, {
        status: "failed",
        attempts,
        nextAttemptAt: nextAttempt,
        lastError:
          error instanceof Error
            ? error.message
            : "Synchronization failed.",
      });
    }
  }

  if (completed > 0) {
    await AsyncStorage.setItem(
      offlineStorageKeys.syncMetadata,
      JSON.stringify({
        lastSuccessfulSyncAt: new Date().toISOString(),
      })
    );
  }

  await clearCompletedOperations();

  return {
    processed,
    completed,
    failed,
    conflicts,
  };
}
