import {
  AdminAuditEvent,
  BusinessKpiSnapshot,
  LearnerAdminSummary,
  SupportCase,
} from "../domain/admin";
import { supabase } from "../services/supabase/client";

export async function searchLearners(
  query: string
): Promise<LearnerAdminSummary[]> {
  const normalized = query.trim();

  if (normalized.length < 2) {
    return [];
  }

  const { data, error } = await supabase.rpc(
    "admin_search_learners",
    {
      search_query: normalized,
    }
  );

  if (error) throw error;
  return (data ?? []) as LearnerAdminSummary[];
}

export async function getLearnerAdminSummary(
  learnerId: string
): Promise<LearnerAdminSummary | null> {
  const { data, error } = await supabase.rpc(
    "admin_get_learner_summary",
    {
      target_learner_id: learnerId,
    }
  );

  if (error) throw error;
  return (data?.[0] ?? null) as LearnerAdminSummary | null;
}

export async function listSupportCases(input?: {
  status?: string;
  assignedAdminId?: string;
}): Promise<SupportCase[]> {
  let request = supabase
    .from("admin_support_case_view")
    .select("*")
    .order("updated_at", {
      ascending: false,
    });

  if (input?.status) {
    request = request.eq("status", input.status);
  }

  if (input?.assignedAdminId) {
    request = request.eq(
      "assigned_admin_id",
      input.assignedAdminId
    );
  }

  const { data, error } = await request;
  if (error) throw error;

  return (data ?? []) as SupportCase[];
}

export async function updateSupportCase(input: {
  caseId: string;
  status: SupportCase["status"];
  assignedAdminId?: string;
  internalNote?: string;
}): Promise<void> {
  const { error } = await supabase.rpc(
    "admin_update_support_case",
    {
      target_case_id: input.caseId,
      next_status: input.status,
      next_assigned_admin_id:
        input.assignedAdminId ?? null,
      internal_note: input.internalNote ?? null,
    }
  );

  if (error) throw error;
}

export async function createAuditEvent(
  event: AdminAuditEvent
): Promise<void> {
  const { error } = await supabase
    .from("admin_audit_events")
    .insert({
      audit_id: event.id,
      actor_id: event.actorId,
      action: event.action,
      target_type: event.targetType,
      target_id: event.targetId ?? null,
      reason: event.reason ?? null,
      metadata: event.metadata ?? {},
      occurred_at: event.occurredAt,
    });

  if (error) throw error;
}

export async function getLatestKpiSnapshot():
  Promise<BusinessKpiSnapshot | null> {
  const { data, error } = await supabase
    .from("business_kpi_daily")
    .select("*")
    .order("date", {
      ascending: false,
    })
    .limit(1)
    .maybeSingle();

  if (error) throw error;
  return data as BusinessKpiSnapshot | null;
}
