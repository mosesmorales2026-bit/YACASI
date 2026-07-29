export type AdminRole =
  | "support_agent"
  | "operations_manager"
  | "analyst"
  | "super_admin";

export type SupportCaseStatus =
  | "new"
  | "in_progress"
  | "waiting_on_learner"
  | "resolved"
  | "closed";

export type AuditAction =
  | "learner_viewed"
  | "support_case_updated"
  | "entitlement_reviewed"
  | "entitlement_override_requested"
  | "account_deletion_reviewed"
  | "export_requested"
  | "admin_login";

export interface AdminActor {
  id: string;
  email: string;
  role: AdminRole;
  active: boolean;
}

export interface LearnerAdminSummary {
  learnerId: string;
  email: string;
  displayName?: string;
  locale: string;
  learningLanguage: string;
  level: string;
  createdAt: string;
  lastActiveAt?: string;
  currentStreak: number;
  xp: number;
  completedMissionCount: number;
  subscriptionTier: "free" | "pro";
  entitlementStatus:
    | "active"
    | "trialing"
    | "expired"
    | "none";
  supportCaseCount: number;
  deletionStatus?: string;
}

export interface SupportCase {
  id: string;
  learnerId?: string;
  subject: string;
  category: string;
  status: SupportCaseStatus;
  priority: "low" | "normal" | "high" | "urgent";
  assignedAdminId?: string;
  createdAt: string;
  updatedAt: string;
  internalNotes: string[];
}

export interface AdminAuditEvent {
  id: string;
  actorId: string;
  action: AuditAction;
  targetType: string;
  targetId?: string;
  reason?: string;
  metadata?: Record<string, string | number | boolean | null>;
  occurredAt: string;
}

export interface BusinessKpiSnapshot {
  date: string;
  mau: number;
  dau: number;
  activatedLearners: number;
  paidSubscribers: number;
  freeToPaidConversionRate: number;
  monthlyRecurringRevenue: number;
  day7RetentionRate: number;
  day30RetentionRate: number;
  paidMonthlyChurnRate: number;
  missionCompletionRate: number;
  crashFreeSessionRate: number;
  openSupportCases: number;
  urgentSupportCases: number;
  aiCostUsd: number;
  speechCostUsd: number;
}
