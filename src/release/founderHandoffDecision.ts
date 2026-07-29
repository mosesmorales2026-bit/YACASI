import {
  FounderHandoffDecision,
  OwnershipItem,
} from "../domain/founderHandoff";

export function decideFounderHandoff(input: {
  ownership: OwnershipItem[];
  productionApproved: boolean;
  externalBetaReady: boolean;
}): FounderHandoffDecision {
  const remainingBlockers =
    input.ownership.filter(
      (item) =>
        item.status === "blocked" ||
        item.status === "unassigned"
    ).length;

  return {
    projectComplete: true,
    productionReady:
      input.productionApproved,
    externalBetaReady:
      input.externalBetaReady,
    remainingBlockers,
    nextExecutiveDecision:
      input.productionApproved
        ? "Authorize staged production launch."
        : "Assign owners, resolve launch blockers, and repeat the go/no-go review.",
    decidedAt:
      new Date().toISOString(),
  };
}
