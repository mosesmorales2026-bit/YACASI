import {
  AccountDeletionRequest,
  FeedbackSubmission,
  SupportDiagnosticContext,
  SupportTicket,
  SupportTicketType,
} from "../../domain/support";
import { supabase } from "../supabase/client";

export async function createSupportTicket(input: {
  learnerId: string;
  type: SupportTicketType;
  subject: string;
  message: string;
  diagnosticContext?: SupportDiagnosticContext;
}): Promise<SupportTicket> {
  const { data, error } = await supabase
    .from("support_tickets")
    .insert({
      learner_id: input.learnerId,
      ticket_type: input.type,
      subject: input.subject.trim(),
      message: input.message.trim(),
      status: "open",
      diagnostic_context:
        input.diagnosticContext ?? {},
    })
    .select("*")
    .single();

  if (error) throw error;

  return {
    id: data.id,
    learnerId: data.learner_id,
    type: data.ticket_type,
    subject: data.subject,
    message: data.message,
    status: data.status,
    diagnosticContext:
      data.diagnostic_context ?? undefined,
    createdAt: data.created_at,
    updatedAt: data.updated_at,
  };
}

export async function listSupportTickets(
  learnerId: string
): Promise<SupportTicket[]> {
  const { data, error } = await supabase
    .from("support_tickets")
    .select("*")
    .eq("learner_id", learnerId)
    .order("created_at", { ascending: false });

  if (error) throw error;

  return (data ?? []).map((row) => ({
    id: row.id,
    learnerId: row.learner_id,
    type: row.ticket_type,
    subject: row.subject,
    message: row.message,
    status: row.status,
    diagnosticContext:
      row.diagnostic_context ?? undefined,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  }));
}

export async function submitFeedback(
  feedback: FeedbackSubmission
): Promise<void> {
  const { error } = await supabase
    .from("feedback_submissions")
    .insert({
      learner_id: feedback.learnerId,
      category: feedback.category,
      rating: feedback.rating ?? null,
      message: feedback.message.trim(),
      mission_id: feedback.missionId ?? null,
    });

  if (error) throw error;
}

export async function createAccountDeletionRequest(input: {
  learnerId: string;
  reason?: string;
}): Promise<AccountDeletionRequest> {
  const { data, error } = await supabase
    .from("account_deletion_requests")
    .insert({
      learner_id: input.learnerId,
      reason: input.reason?.trim() || null,
      status: "requested",
    })
    .select("*")
    .single();

  if (error) throw error;

  return {
    id: data.id,
    learnerId: data.learner_id,
    status: data.status,
    reason: data.reason ?? undefined,
    requestedAt: data.requested_at,
    scheduledFor: data.scheduled_for ?? undefined,
    completedAt: data.completed_at ?? undefined,
    canceledAt: data.canceled_at ?? undefined,
  };
}

export async function getLatestDeletionRequest(
  learnerId: string
): Promise<AccountDeletionRequest | null> {
  const { data, error } = await supabase
    .from("account_deletion_requests")
    .select("*")
    .eq("learner_id", learnerId)
    .order("requested_at", { ascending: false })
    .limit(1)
    .maybeSingle();

  if (error) throw error;
  if (!data) return null;

  return {
    id: data.id,
    learnerId: data.learner_id,
    status: data.status,
    reason: data.reason ?? undefined,
    requestedAt: data.requested_at,
    scheduledFor: data.scheduled_for ?? undefined,
    completedAt: data.completed_at ?? undefined,
    canceledAt: data.canceled_at ?? undefined,
  };
}

export async function cancelDeletionRequest(
  requestId: string
): Promise<void> {
  const { error } = await supabase
    .from("account_deletion_requests")
    .update({
      status: "canceled",
      canceled_at: new Date().toISOString(),
    })
    .eq("id", requestId)
    .in("status", [
      "requested",
      "verification_pending",
      "scheduled",
    ]);

  if (error) throw error;
}
