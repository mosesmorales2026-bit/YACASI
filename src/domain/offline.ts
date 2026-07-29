export type SyncOperationType =
  | "mission_progress"
  | "practice_completion"
  | "vocabulary_mastery"
  | "conversation_summary"
  | "pronunciation_assessment";

export type SyncOperationStatus =
  | "pending"
  | "syncing"
  | "completed"
  | "failed"
  | "conflict";

export interface CachedMissionPackage {
  missionId: string;
  sequence: number;
  version: string;
  language: "en" | "es";
  payload: unknown;
  downloadedAt: string;
  expiresAt?: string;
}

export interface SyncOperation {
  id: string;
  learnerId: string;
  operationType: SyncOperationType;
  entityId: string;
  payload: unknown;
  status: SyncOperationStatus;
  attempts: number;
  createdAt: string;
  updatedAt: string;
  nextAttemptAt?: string;
  lastError?: string;
  serverVersion?: string;
  clientVersion?: string;
}

export interface SyncConflict {
  operationId: string;
  entityId: string;
  localPayload: unknown;
  remotePayload: unknown;
  resolution:
    | "local_wins"
    | "remote_wins"
    | "merged"
    | "manual_review";
}

export interface OfflineStatus {
  isOnline: boolean;
  cachedMissionCount: number;
  pendingSyncCount: number;
  failedSyncCount: number;
  lastSuccessfulSyncAt?: string;
}
