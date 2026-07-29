export type QaSeverity =
  | "blocker"
  | "critical"
  | "major"
  | "minor"
  | "informational";

export type QaStatus =
  | "not_run"
  | "passed"
  | "failed"
  | "blocked"
  | "skipped";

export interface QaStep {
  id: string;
  title: string;
  expected: string;
  status: QaStatus;
  actual?: string;
  evidence?: string;
}

export interface QaJourney {
  id: string;
  title: string;
  category:
    | "authentication"
    | "activation"
    | "learning"
    | "subscription"
    | "offline"
    | "notifications"
    | "support"
    | "privacy"
    | "accessibility"
    | "release";
  required: boolean;
  severityOnFailure: QaSeverity;
  prerequisites: string[];
  steps: QaStep[];
}

export interface LaunchBlocker {
  id: string;
  title: string;
  severity: QaSeverity;
  category: string;
  status: "open" | "resolved" | "accepted_risk";
  sourceJourneyId?: string;
  evidence: string;
  requiredAction: string;
  ownerRole?: string;
}

export interface AlphaQaReport {
  version: string;
  generatedAt: string;
  readyForExternalAlpha: boolean;
  totalJourneys: number;
  passedJourneys: number;
  failedJourneys: number;
  blockedJourneys: number;
  openBlockers: number;
  journeys: QaJourney[];
  blockers: LaunchBlocker[];
}
