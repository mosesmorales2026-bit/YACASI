export type OwnershipStatus =
  | "owned"
  | "unassigned"
  | "blocked"
  | "complete";

export type LaunchActionStatus =
  | "not_started"
  | "in_progress"
  | "blocked"
  | "complete";

export interface OwnershipItem {
  id: string;
  workstream: string;
  deliverable: string;
  accountableOwner: string;
  responsibleOwner: string;
  consulted: string[];
  informed: string[];
  status: OwnershipStatus;
  dueBeforeLaunch: boolean;
  blocker?: string;
}

export interface LaunchExecutionItem {
  id: string;
  phase:
    | "pre_launch"
    | "launch_day"
    | "post_launch";
  timing: string;
  action: string;
  owner: string;
  status: LaunchActionStatus;
  evidenceRequired: string;
  rollbackTrigger?: string;
}

export interface FounderHandoffDecision {
  projectComplete: boolean;
  productionReady: boolean;
  externalBetaReady: boolean;
  remainingBlockers: number;
  nextExecutiveDecision: string;
  decidedAt: string;
}
