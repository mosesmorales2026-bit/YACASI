export type ReliabilitySeverity =
  | "critical"
  | "high"
  | "medium"
  | "low";

export type ReleaseGateStatus =
  | "pass"
  | "fail"
  | "blocked"
  | "not_run";

export interface PerformanceBudget {
  metric: string;
  target: number;
  unit: string;
  percentile?: "p50" | "p75" | "p95" | "p99";
  environment: "development" | "preview" | "production";
  severity: ReliabilitySeverity;
}

export interface ServiceLevelObjective {
  name: string;
  target: number;
  windowDays: number;
  indicator: string;
  errorBudgetPercent: number;
  severity: ReliabilitySeverity;
}

export interface LoadTestScenario {
  id: string;
  name: string;
  objective: string;
  virtualUsers: number;
  durationMinutes: number;
  rampMinutes: number;
  requestMix: Record<string, number>;
  passCriteria: string[];
}

export interface FailureMode {
  id: string;
  component: string;
  trigger: string;
  expectedBehavior: string;
  learnerImpact: string;
  severity: ReliabilitySeverity;
}

export interface ReleaseGate {
  id: string;
  name: string;
  status: ReleaseGateStatus;
  evidence?: string;
  owner: string;
  blocking: boolean;
}

export interface ReliabilitySnapshot {
  generatedAt: string;
  crashFreeSessionRate: number;
  apiSuccessRate: number;
  p95ApiLatencyMs: number;
  p95ScreenReadyMs: number;
  p95AiResponseMs: number;
  failedPaymentRate: number;
  offlineSyncFailureRate: number;
  openCriticalIncidents: number;
  openHighIncidents: number;
}
