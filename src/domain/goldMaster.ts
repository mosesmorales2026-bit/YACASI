export type SignoffStatus =
  | "approved"
  | "rejected"
  | "pending"
  | "blocked";

export interface ProductionSignoff {
  area: string;
  owner: string;
  status: SignoffStatus;
  evidence?: string;
  blocker?: string;
}

export interface DisasterRecoveryCheck {
  id: string;
  capability: string;
  status: "passed" | "failed" | "not_run" | "blocked";
  rtoMinutes: number;
  rpoMinutes: number;
  evidence?: string;
  blocker?: string;
}

export interface GoldMasterDecision {
  version: string;
  decision: "approve" | "reject";
  productionApproved: boolean;
  goldMasterReady: boolean;
  unresolvedCriticalCount: number;
  rationale: string;
  decidedAt: string;
}
