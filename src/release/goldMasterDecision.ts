import {
  DisasterRecoveryCheck,
  GoldMasterDecision,
  ProductionSignoff,
} from "../domain/goldMaster";

export function decideGoldMaster(input: {
  version: string;
  signoffs: ProductionSignoff[];
  recoveryChecks: DisasterRecoveryCheck[];
  criticalQaOpen: number;
  storeSubmissionReady: boolean;
}): GoldMasterDecision {
  const signoffsApproved =
    input.signoffs.every(
      (item) => item.status === "approved"
    );

  const recoveryPassed =
    input.recoveryChecks.every(
      (item) => item.status === "passed"
    );

  const goldMasterReady =
    signoffsApproved &&
    recoveryPassed &&
    input.criticalQaOpen === 0 &&
    input.storeSubmissionReady;

  return {
    version: input.version,
    decision:
      goldMasterReady
        ? "approve"
        : "reject",
    productionApproved:
      goldMasterReady,
    goldMasterReady,
    unresolvedCriticalCount:
      input.criticalQaOpen,
    rationale:
      goldMasterReady
        ? "All production, QA, recovery, and store gates passed."
        : "Gold Master cannot be approved while production sign-offs, disaster-recovery tests, critical QA, or store requirements remain incomplete.",
    decidedAt:
      new Date().toISOString(),
  };
}
