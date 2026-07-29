import {
  AdminAuditEvent,
  AuditAction,
} from "../domain/admin";
import { createAuditEvent } from "./adminRepository";

export async function auditAdminAction(input: {
  actorId: string;
  action: AuditAction;
  targetType: string;
  targetId?: string;
  reason?: string;
  metadata?: AdminAuditEvent["metadata"];
}): Promise<void> {
  const event: AdminAuditEvent = {
    id: `audit:${Date.now()}:${Math.random()
      .toString(36)
      .slice(2, 10)}`,
    actorId: input.actorId,
    action: input.action,
    targetType: input.targetType,
    targetId: input.targetId,
    reason: input.reason,
    metadata: input.metadata,
    occurredAt: new Date().toISOString(),
  };

  await createAuditEvent(event);
}
