import {
  LoadTestScenario,
} from "../domain/reliability";

export const loadTestScenarios:
  LoadTestScenario[] = [
    {
      id: "LT-001",
      name: "Alpha morning practice burst",
      objective:
        "Verify core authenticated reads and progress writes during a concentrated practice period.",
      virtualUsers: 250,
      durationMinutes: 20,
      rampMinutes: 5,
      requestMix: {
        session_refresh: 10,
        daily_plan_read: 20,
        mission_read: 25,
        progress_write: 20,
        vocabulary_review_write: 15,
        analytics_event: 10,
      },
      passCriteria: [
        "Core request success rate >= 99.5%",
        "p95 read latency <= 800 ms",
        "p95 progress-write latency <= 1200 ms",
        "No duplicate progress records",
        "No learner data crossover",
      ],
    },
    {
      id: "LT-002",
      name: "AI tutor concurrency",
      objective:
        "Verify queueing, usage limits, timeouts, and graceful degradation for tutor requests.",
      virtualUsers: 100,
      durationMinutes: 15,
      rampMinutes: 3,
      requestMix: {
        conversation_start: 20,
        tutor_turn: 60,
        conversation_summary: 20,
      },
      passCriteria: [
        "Accepted request success rate >= 99%",
        "p95 first response <= 8 seconds",
        "Usage limits remain correct",
        "Provider timeout does not cascade to core APIs",
      ],
    },
    {
      id: "LT-003",
      name: "Entitlement verification burst",
      objective:
        "Verify subscription checks during app launch and purchase restoration.",
      virtualUsers: 500,
      durationMinutes: 10,
      rampMinutes: 2,
      requestMix: {
        entitlement_check: 80,
        purchase_restore: 20,
      },
      passCriteria: [
        "Entitlement accuracy >= 99.99%",
        "p95 entitlement response <= 1000 ms",
        "Cached paid access survives temporary provider failure",
      ],
    },
  ];
