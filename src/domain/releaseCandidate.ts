export type StorePlatform =
  | "apple_app_store"
  | "google_play";

export type SubmissionAssetStatus =
  | "ready"
  | "blocked"
  | "not_started"
  | "not_applicable";

export type QaExecutionStatus =
  | "passed"
  | "failed"
  | "blocked"
  | "not_run";

export interface StoreSubmissionAsset {
  id: string;
  platform: StorePlatform;
  name: string;
  status: SubmissionAssetStatus;
  owner: string;
  evidence?: string;
  blocker?: string;
}

export interface QaMatrixEntry {
  id: string;
  area: string;
  scenario: string;
  platform:
    | "ios"
    | "android"
    | "web"
    | "backend"
    | "cross_platform";
  priority:
    | "critical"
    | "high"
    | "medium"
    | "low";
  automated: boolean;
  status: QaExecutionStatus;
  evidence?: string;
  blocker?: string;
}

export interface LaunchReadinessDecision {
  version: string;
  decision:
    | "go"
    | "conditional_go"
    | "no_go";
  automatedFoundationPassed: boolean;
  externalBetaReady: boolean;
  blockingIssueCount: number;
  blockers: string[];
  rationale: string;
  decidedAt: string;
}
