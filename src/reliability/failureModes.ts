import {
  FailureMode,
} from "../domain/reliability";

export const criticalFailureModes:
  FailureMode[] = [
    {
      id: "FM-001",
      component: "Authentication",
      trigger:
        "Supabase authentication unavailable",
      expectedBehavior:
        "Keep the current valid session usable when safe, block privileged changes, and present a retry path.",
      learnerImpact:
        "Existing learner may continue offline study but cannot sign in on a new device.",
      severity: "critical",
    },
    {
      id: "FM-002",
      component: "Progress persistence",
      trigger:
        "Progress write times out",
      expectedBehavior:
        "Queue an idempotent offline mutation and visibly confirm pending sync.",
      learnerImpact:
        "Learning can continue without silently losing completed work.",
      severity: "critical",
    },
    {
      id: "FM-003",
      component: "AI tutor",
      trigger:
        "AI provider is slow or unavailable",
      expectedBehavior:
        "Stop retries after the configured limit and offer structured non-AI practice.",
      learnerImpact:
        "Conversation is unavailable, but core learning remains usable.",
      severity: "high",
    },
    {
      id: "FM-004",
      component: "Speech processing",
      trigger:
        "Transcription or pronunciation provider fails",
      expectedBehavior:
        "Preserve the recording locally only when consented, provide retry or text practice, and avoid false scores.",
      learnerImpact:
        "Learner cannot receive pronunciation feedback for that attempt.",
      severity: "high",
    },
    {
      id: "FM-005",
      component: "Subscriptions",
      trigger:
        "Entitlement provider unavailable",
      expectedBehavior:
        "Use a short-lived verified cache, never downgrade immediately, and recheck server-side.",
      learnerImpact:
        "Paid learners retain temporary access while verification recovers.",
      severity: "critical",
    },
    {
      id: "FM-006",
      component: "Offline sync",
      trigger:
        "Repeated sync conflict",
      expectedBehavior:
        "Stop destructive retries, preserve both versions, and request reconciliation.",
      learnerImpact:
        "Progress may be delayed but should not be silently overwritten.",
      severity: "critical",
    },
  ];
