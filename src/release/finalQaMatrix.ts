import {
  QaMatrixEntry,
} from "../domain/releaseCandidate";

export const finalQaMatrix:
  QaMatrixEntry[] = [
    {
      id: "QA-001",
      area: "Authentication",
      scenario:
        "Create account, sign in, sign out, reset password, and restore session.",
      platform: "cross_platform",
      priority: "critical",
      automated: true,
      status: "blocked",
      blocker:
        "Production authentication is not deployed.",
    },
    {
      id: "QA-002",
      area: "Onboarding",
      scenario:
        "Complete language, goal, level, preference, and notification setup.",
      platform: "cross_platform",
      priority: "critical",
      automated: true,
      status: "passed",
      evidence:
        "Automated foundation validation.",
    },
    {
      id: "QA-003",
      area: "Curriculum",
      scenario:
        "Open and complete representative missions across all levels.",
      platform: "cross_platform",
      priority: "critical",
      automated: true,
      status: "passed",
      evidence:
        "70-mission curriculum audit.",
    },
    {
      id: "QA-004",
      area: "Progress",
      scenario:
        "Persist mission, vocabulary, streak, XP, and achievement progress.",
      platform: "backend",
      priority: "critical",
      automated: true,
      status: "blocked",
      blocker:
        "Production persistence and migration execution are not verified.",
    },
    {
      id: "QA-005",
      area: "Offline",
      scenario:
        "Complete supported practice offline, terminate app, reopen, and sync.",
      platform: "cross_platform",
      priority: "critical",
      automated: true,
      status: "not_run",
      blocker:
        "Physical-device offline test has not been run.",
    },
    {
      id: "QA-006",
      area: "AI Tutor",
      scenario:
        "Run conversation, correction, personalization, limits, fallback, and timeout paths.",
      platform: "backend",
      priority: "critical",
      automated: true,
      status: "blocked",
      blocker:
        "Production AI provider and server orchestration are not deployed.",
    },
    {
      id: "QA-007",
      area: "Speech",
      scenario:
        "Record, transcribe, score, retry, cancel, and handle provider failure.",
      platform: "cross_platform",
      priority: "critical",
      automated: true,
      status: "blocked",
      blocker:
        "Production speech provider is not deployed.",
    },
    {
      id: "QA-008",
      area: "Subscriptions",
      scenario:
        "Start trial, buy monthly, buy annual, restore, expire, refund, and verify access.",
      platform: "cross_platform",
      priority: "critical",
      automated: true,
      status: "blocked",
      blocker:
        "RevenueCat and store sandbox end-to-end testing is incomplete.",
    },
    {
      id: "QA-009",
      area: "Accessibility",
      scenario:
        "Complete critical paths with screen reader, large text, and reduced motion.",
      platform: "cross_platform",
      priority: "critical",
      automated: true,
      status: "not_run",
      blocker:
        "Manual assistive-technology QA is incomplete.",
    },
    {
      id: "QA-010",
      area: "Privacy",
      scenario:
        "Export data, delete tutor memory, delete account, and verify erasure.",
      platform: "backend",
      priority: "critical",
      automated: true,
      status: "blocked",
      blocker:
        "Production privacy flows are not deployed or verified.",
    },
    {
      id: "QA-011",
      area: "Performance",
      scenario:
        "Measure startup, screen readiness, interaction, memory, and bundle size.",
      platform: "cross_platform",
      priority: "high",
      automated: false,
      status: "not_run",
      blocker:
        "Physical-device performance measurement is incomplete.",
    },
    {
      id: "QA-012",
      area: "Load",
      scenario:
        "Run core, AI, and entitlement load scenarios in isolated environment.",
      platform: "backend",
      priority: "critical",
      automated: false,
      status: "not_run",
      blocker:
        "Load-test environment has not been provisioned.",
    },
    {
      id: "QA-013",
      area: "Community",
      scenario:
        "Create invite-only group, join, share, report, and verify privacy defaults.",
      platform: "cross_platform",
      priority: "high",
      automated: true,
      status: "passed",
      evidence:
        "Task 083 social validation.",
    },
    {
      id: "QA-014",
      area: "Admin",
      scenario:
        "Verify role permissions, learner lookup, case handling, KPI access, and audit logs.",
      platform: "backend",
      priority: "high",
      automated: true,
      status: "blocked",
      blocker:
        "Privileged production admin functions are not deployed.",
    },
    {
      id: "QA-015",
      area: "Store Build",
      scenario:
        "Install signed iOS and Android release builds from distribution channels.",
      platform: "cross_platform",
      priority: "critical",
      automated: false,
      status: "not_run",
      blocker:
        "Signed release builds have not been created.",
    },
  ];
