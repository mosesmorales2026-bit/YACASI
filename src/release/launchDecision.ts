import {
  LaunchReadinessDecision,
  QaMatrixEntry,
  StoreSubmissionAsset,
} from "../domain/releaseCandidate";

export function makeLaunchDecision(input: {
  version: string;
  qa: QaMatrixEntry[];
  assets: StoreSubmissionAsset[];
  automatedFoundationPassed: boolean;
}): LaunchReadinessDecision {
  const qaBlockers = input.qa
    .filter(
      (entry) =>
        entry.priority === "critical" &&
        entry.status !== "passed"
    )
    .map(
      (entry) =>
        `${entry.id}: ${entry.scenario}`
    );

  const assetBlockers = input.assets
    .filter(
      (asset) =>
        asset.status !== "ready" &&
        asset.status !== "not_applicable"
    )
    .map(
      (asset) =>
        `${asset.id}: ${asset.name}`
    );

  const blockers = [
    ...qaBlockers,
    ...assetBlockers,
  ];

  return {
    version: input.version,
    decision:
      blockers.length === 0 &&
      input.automatedFoundationPassed
        ? "go"
        : "no_go",
    automatedFoundationPassed:
      input.automatedFoundationPassed,
    externalBetaReady:
      blockers.length === 0 &&
      input.automatedFoundationPassed,
    blockingIssueCount:
      blockers.length,
    blockers,
    rationale:
      blockers.length === 0
        ? "All critical QA and submission gates passed."
        : "Automated foundations pass, but production integrations, physical-device QA, store assets, and required legal/support endpoints are incomplete.",
    decidedAt:
      new Date().toISOString(),
  };
}
