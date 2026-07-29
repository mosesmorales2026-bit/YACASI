import {
  PerformanceBudget,
  ServiceLevelObjective,
} from "../domain/reliability";

export const mobilePerformanceBudgets:
  PerformanceBudget[] = [
    {
      metric: "cold_start_interactive",
      target: 3000,
      unit: "ms",
      percentile: "p95",
      environment: "production",
      severity: "high",
    },
    {
      metric: "warm_start_interactive",
      target: 1500,
      unit: "ms",
      percentile: "p95",
      environment: "production",
      severity: "medium",
    },
    {
      metric: "screen_ready",
      target: 1200,
      unit: "ms",
      percentile: "p95",
      environment: "production",
      severity: "high",
    },
    {
      metric: "interaction_latency",
      target: 100,
      unit: "ms",
      percentile: "p75",
      environment: "production",
      severity: "medium",
    },
    {
      metric: "javascript_bundle_compressed",
      target: 3500,
      unit: "KB",
      environment: "production",
      severity: "high",
    },
    {
      metric: "memory_peak_mid_tier_device",
      target: 300,
      unit: "MB",
      environment: "production",
      severity: "high",
    },
  ];

export const serviceLevelObjectives:
  ServiceLevelObjective[] = [
    {
      name: "Core API availability",
      target: 99.9,
      windowDays: 30,
      indicator:
        "Successful authenticated core API requests divided by total eligible requests.",
      errorBudgetPercent: 0.1,
      severity: "critical",
    },
    {
      name: "Learning progress durability",
      target: 99.99,
      windowDays: 30,
      indicator:
        "Successfully persisted progress mutations divided by accepted progress mutations.",
      errorBudgetPercent: 0.01,
      severity: "critical",
    },
    {
      name: "AI tutor response success",
      target: 99.0,
      windowDays: 30,
      indicator:
        "Completed AI tutor responses divided by accepted tutor requests, excluding learner cancellation.",
      errorBudgetPercent: 1.0,
      severity: "high",
    },
    {
      name: "Subscription entitlement correctness",
      target: 99.99,
      windowDays: 30,
      indicator:
        "Correct entitlement resolutions divided by entitlement checks.",
      errorBudgetPercent: 0.01,
      severity: "critical",
    },
  ];
