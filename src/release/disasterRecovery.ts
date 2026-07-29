import {
  DisasterRecoveryCheck,
} from "../domain/goldMaster";

export const disasterRecoveryChecks:
  DisasterRecoveryCheck[] = [
    {
      id: "DR-001",
      capability: "Database point-in-time recovery",
      status: "not_run",
      rtoMinutes: 120,
      rpoMinutes: 15,
      blocker:
        "Production database and backup policy are not deployed.",
    },
    {
      id: "DR-002",
      capability: "Authentication configuration recovery",
      status: "not_run",
      rtoMinutes: 120,
      rpoMinutes: 60,
      blocker:
        "Production authentication configuration is not deployed.",
    },
    {
      id: "DR-003",
      capability: "Object storage recovery",
      status: "not_run",
      rtoMinutes: 240,
      rpoMinutes: 60,
      blocker:
        "Production storage architecture is not finalized.",
    },
    {
      id: "DR-004",
      capability: "Configuration and secrets recovery",
      status: "blocked",
      rtoMinutes: 60,
      rpoMinutes: 0,
      blocker:
        "Production secret-management process is not verified.",
    },
    {
      id: "DR-005",
      capability: "Application rollback",
      status: "not_run",
      rtoMinutes: 30,
      rpoMinutes: 0,
      blocker:
        "Signed production builds and rollback channels do not exist yet.",
    },
    {
      id: "DR-006",
      capability: "Provider outage failover",
      status: "not_run",
      rtoMinutes: 60,
      rpoMinutes: 0,
      blocker:
        "AI, speech, and entitlement providers are not deployed.",
    },
  ];

export function disasterRecoveryPassed(
  checks: DisasterRecoveryCheck[]
): boolean {
  return checks.every(
    (check) => check.status === "passed"
  );
}
