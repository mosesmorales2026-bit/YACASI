import AsyncStorage from "@react-native-async-storage/async-storage";
import { SyncOperation } from "../../domain/offline";
import { offlineStorageKeys } from "./offlineStorageKeys";

async function readQueue(): Promise<SyncOperation[]> {
  const value = await AsyncStorage.getItem(
    offlineStorageKeys.syncQueue
  );
  return value ? JSON.parse(value) : [];
}

async function writeQueue(
  queue: SyncOperation[]
): Promise<void> {
  await AsyncStorage.setItem(
    offlineStorageKeys.syncQueue,
    JSON.stringify(queue)
  );
}

export async function listSyncOperations(): Promise<
  SyncOperation[]
> {
  return readQueue();
}

export async function enqueueSyncOperation(
  input: Omit<
    SyncOperation,
    | "id"
    | "status"
    | "attempts"
    | "createdAt"
    | "updatedAt"
  >
): Promise<SyncOperation> {
  const now = new Date().toISOString();
  const operation: SyncOperation = {
    ...input,
    id: `${input.operationType}:${input.entityId}:${Date.now()}`,
    status: "pending",
    attempts: 0,
    createdAt: now,
    updatedAt: now,
  };

  const queue = await readQueue();
  await writeQueue([...queue, operation]);
  return operation;
}

export async function updateSyncOperation(
  id: string,
  patch: Partial<SyncOperation>
): Promise<SyncOperation | null> {
  const queue = await readQueue();
  let updated: SyncOperation | null = null;

  const next = queue.map((operation) => {
    if (operation.id !== id) return operation;
    updated = {
      ...operation,
      ...patch,
      updatedAt: new Date().toISOString(),
    };
    return updated;
  });

  await writeQueue(next);
  return updated;
}

export async function removeSyncOperation(
  id: string
): Promise<void> {
  const queue = await readQueue();
  await writeQueue(
    queue.filter((operation) => operation.id !== id)
  );
}

export async function clearCompletedOperations(): Promise<void> {
  const queue = await readQueue();
  await writeQueue(
    queue.filter(
      (operation) => operation.status !== "completed"
    )
  );
}
