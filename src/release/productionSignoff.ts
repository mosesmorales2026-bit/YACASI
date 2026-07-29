import {
  ProductionSignoff,
} from "../domain/goldMaster";

export const productionSignoffs:
  ProductionSignoff[] = [
    {
      area: "Engineering",
      owner: "Engineering Lead",
      status: "blocked",
      blocker:
        "Production integrations and signed builds remain incomplete.",
    },
    {
      area: "Quality Assurance",
      owner: "QA Lead",
      status: "blocked",
      blocker:
        "Physical-device, accessibility, and load testing remain incomplete.",
    },
    {
      area: "Security",
      owner: "Security Owner",
      status: "pending",
      blocker:
        "Penetration testing and final dependency review are not complete.",
    },
    {
      area: "Privacy and Compliance",
      owner: "Product/Legal",
      status: "blocked",
      blocker:
        "Production privacy policy, data safety forms, and deletion verification are incomplete.",
    },
    {
      area: "Operations",
      owner: "Operations Lead",
      status: "pending",
      blocker:
        "Live monitoring, support routing, and incident contacts are not verified.",
    },
    {
      area: "Product",
      owner: "Product Owner",
      status: "blocked",
      blocker:
        "Store assets and submission requirements remain incomplete.",
    },
  ];

export function allSignoffsApproved(
  signoffs: ProductionSignoff[]
): boolean {
  return signoffs.every(
    (signoff) =>
      signoff.status === "approved"
  );
}
