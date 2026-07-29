import { SyncConflict, SyncOperation } from "../../domain/offline";

export function resolveSyncConflict(input: {
  operation: SyncOperation;
  remotePayload: any;
  remoteUpdatedAt?: string;
  localUpdatedAt?: string;
}): SyncConflict {
  const localTime = input.localUpdatedAt
    ? new Date(input.localUpdatedAt).getTime()
    : new Date(input.operation.updatedAt).getTime();

  const remoteTime = input.remoteUpdatedAt
    ? new Date(input.remoteUpdatedAt).getTime()
    : 0;

  if (
    input.operation.operationType === "mission_progress"
  ) {
    const local = input.operation.payload as any;
    const remote = input.remotePayload as any;

    return {
      operationId: input.operation.id,
      entityId: input.operation.entityId,
      localPayload: local,
      remotePayload: remote,
      resolution: "merged",
    };
  }

  if (localTime >= remoteTime) {
    return {
      operationId: input.operation.id,
      entityId: input.operation.entityId,
      localPayload: input.operation.payload,
      remotePayload: input.remotePayload,
      resolution: "local_wins",
    };
  }

  return {
    operationId: input.operation.id,
    entityId: input.operation.entityId,
    localPayload: input.operation.payload,
    remotePayload: input.remotePayload,
    resolution: "remote_wins",
  };
}

export function mergeMissionProgress(
  local: any,
  remote: any
): any {
  return {
    ...remote,
    ...local,
    completed: Boolean(
      local?.completed || remote?.completed
    ),
    xpEarned: Math.max(
      Number(local?.xpEarned ?? 0),
      Number(remote?.xpEarned ?? 0)
    ),
    score: Math.max(
      Number(local?.score ?? 0),
      Number(remote?.score ?? 0)
    ),
    completedAt:
      local?.completedAt ?? remote?.completedAt,
  };
}
