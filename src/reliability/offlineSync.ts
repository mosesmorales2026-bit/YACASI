export interface SyncMutation {
  id: string;
  learnerId: string;
  entityType: string;
  entityId: string;
  operation: "upsert" | "delete";
  payload: Record<string, unknown>;
  occurredAt: string;
  attemptCount: number;
  idempotencyKey: string;
}

export interface SyncResult {
  mutationId: string;
  status:
    | "applied"
    | "duplicate"
    | "retry"
    | "conflict"
    | "failed";
  reason?: string;
}

export function buildIdempotencyKey(
  mutation: Omit<
    SyncMutation,
    "idempotencyKey"
  >
): string {
  return [
    mutation.learnerId,
    mutation.entityType,
    mutation.entityId,
    mutation.operation,
    mutation.occurredAt,
  ].join(":");
}

export function resolveLastWriteWins(input: {
  localOccurredAt: string;
  remoteUpdatedAt: string;
}): "local" | "remote" {
  return input.localOccurredAt >
    input.remoteUpdatedAt
    ? "local"
    : "remote";
}

export function canRetrySync(
  mutation: SyncMutation
): boolean {
  return mutation.attemptCount < 5;
}
