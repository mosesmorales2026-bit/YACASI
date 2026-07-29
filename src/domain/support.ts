export type SupportTicketType =
  | "general_question"
  | "billing"
  | "technical_issue"
  | "content_feedback"
  | "safety_or_privacy"
  | "bug_report";

export type SupportTicketStatus =
  | "open"
  | "in_review"
  | "waiting_on_user"
  | "resolved"
  | "closed";

export interface SupportDiagnosticContext {
  appVersion: string;
  platform?: "ios" | "android" | "web";
  deviceModel?: string;
  operatingSystem?: string;
  locale?: string;
  timezone?: string;
  isOnline?: boolean;
  lastRoute?: string;
  pendingSyncCount?: number;
  failedSyncCount?: number;
}

export interface SupportTicket {
  id: string;
  learnerId: string;
  type: SupportTicketType;
  subject: string;
  message: string;
  status: SupportTicketStatus;
  diagnosticContext?: SupportDiagnosticContext;
  createdAt: string;
  updatedAt: string;
}

export interface FeedbackSubmission {
  learnerId: string;
  category:
    | "curriculum"
    | "conversation"
    | "pronunciation"
    | "navigation"
    | "performance"
    | "other";
  rating?: number;
  message: string;
  missionId?: string;
}

export type AccountDeletionStatus =
  | "requested"
  | "verification_pending"
  | "scheduled"
  | "completed"
  | "canceled"
  | "failed";

export interface AccountDeletionRequest {
  id: string;
  learnerId: string;
  status: AccountDeletionStatus;
  reason?: string;
  requestedAt: string;
  scheduledFor?: string;
  completedAt?: string;
  canceledAt?: string;
}
