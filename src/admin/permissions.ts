import { AdminRole, AuditAction } from "../domain/admin";

export type AdminPermission =
  | "view_learner"
  | "view_support"
  | "update_support"
  | "view_entitlement"
  | "request_entitlement_override"
  | "view_deletion"
  | "review_deletion"
  | "view_kpis"
  | "export_aggregates"
  | "manage_admins";

const rolePermissions: Record<
  AdminRole,
  AdminPermission[]
> = {
  support_agent: [
    "view_learner",
    "view_support",
    "update_support",
    "view_entitlement",
    "view_deletion",
  ],
  operations_manager: [
    "view_learner",
    "view_support",
    "update_support",
    "view_entitlement",
    "request_entitlement_override",
    "view_deletion",
    "review_deletion",
    "view_kpis",
    "export_aggregates",
  ],
  analyst: [
    "view_kpis",
    "export_aggregates",
  ],
  super_admin: [
    "view_learner",
    "view_support",
    "update_support",
    "view_entitlement",
    "request_entitlement_override",
    "view_deletion",
    "review_deletion",
    "view_kpis",
    "export_aggregates",
    "manage_admins",
  ],
};

export function hasAdminPermission(
  role: AdminRole,
  permission: AdminPermission
): boolean {
  return rolePermissions[role].includes(permission);
}

export const auditedActions: AuditAction[] = [
  "learner_viewed",
  "support_case_updated",
  "entitlement_reviewed",
  "entitlement_override_requested",
  "account_deletion_reviewed",
  "export_requested",
  "admin_login",
];
