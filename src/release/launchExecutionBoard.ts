import {
  LaunchExecutionItem,
} from "../domain/founderHandoff";

export const launchExecutionBoard:
  LaunchExecutionItem[] = [
    {
      id: "LE-001",
      phase: "pre_launch",
      timing: "T-14 days",
      action:
        "Freeze launch scope and reject new non-critical features.",
      owner: "Founder/Product",
      status: "not_started",
      evidenceRequired:
        "Approved scope-freeze record.",
    },
    {
      id: "LE-002",
      phase: "pre_launch",
      timing: "T-10 days",
      action:
        "Complete security, privacy, device, subscription, and accessibility sign-offs.",
      owner: "Functional owners",
      status: "blocked",
      evidenceRequired:
        "Signed approval records and linked test evidence.",
    },
    {
      id: "LE-003",
      phase: "pre_launch",
      timing: "T-7 days",
      action:
        "Run load, backup restore, rollback, and outage drills.",
      owner: "Engineering/Operations",
      status: "blocked",
      evidenceRequired:
        "Timestamped test reports and remediation confirmation.",
      rollbackTrigger:
        "Any critical data-loss, entitlement, privacy, or recovery failure.",
    },
    {
      id: "LE-004",
      phase: "pre_launch",
      timing: "T-5 days",
      action:
        "Submit builds for internal distribution and complete final regression.",
      owner: "Engineering/QA",
      status: "blocked",
      evidenceRequired:
        "Signed builds and passed QA matrix.",
    },
    {
      id: "LE-005",
      phase: "pre_launch",
      timing: "T-2 days",
      action:
        "Review launch dashboard, on-call schedule, support scripts, and rollback authority.",
      owner: "Operations",
      status: "not_started",
      evidenceRequired:
        "Operational readiness review.",
    },
    {
      id: "LE-006",
      phase: "launch_day",
      timing: "T-60 minutes",
      action:
        "Confirm all launch gates remain green and no critical incident is active.",
      owner: "Launch Commander",
      status: "not_started",
      evidenceRequired:
        "Go/no-go meeting record.",
      rollbackTrigger:
        "Any open critical incident or failed launch gate.",
    },
    {
      id: "LE-007",
      phase: "launch_day",
      timing: "T+0",
      action:
        "Release to the approved limited audience using staged rollout.",
      owner: "Engineering",
      status: "blocked",
      evidenceRequired:
        "Store or distribution console release record.",
    },
    {
      id: "LE-008",
      phase: "launch_day",
      timing: "T+30 minutes",
      action:
        "Review crash rate, authentication, progress writes, subscriptions, AI, and speech health.",
      owner: "Operations/Engineering",
      status: "not_started",
      evidenceRequired:
        "Launch dashboard snapshot.",
      rollbackTrigger:
        "Critical data loss, privacy issue, entitlement failure, or crash-rate breach.",
    },
    {
      id: "LE-009",
      phase: "launch_day",
      timing: "T+4 hours",
      action:
        "Review support volume, conversion, latency, and error budgets.",
      owner: "Launch team",
      status: "not_started",
      evidenceRequired:
        "Four-hour launch review.",
    },
    {
      id: "LE-010",
      phase: "post_launch",
      timing: "T+1 day",
      action:
        "Complete day-one review and decide whether to expand, hold, or roll back.",
      owner: "Founder/Launch Commander",
      status: "not_started",
      evidenceRequired:
        "Day-one decision record.",
    },
    {
      id: "LE-011",
      phase: "post_launch",
      timing: "T+7 days",
      action:
        "Review retention, learning outcomes, support themes, cost, and reliability.",
      owner: "Founder/Product",
      status: "not_started",
      evidenceRequired:
        "Week-one business and product review.",
    },
    {
      id: "LE-012",
      phase: "post_launch",
      timing: "T+30 days",
      action:
        "Approve roadmap changes based on measured outcomes.",
      owner: "Founder",
      status: "not_started",
      evidenceRequired:
        "Thirty-day launch retrospective.",
    },
  ];
