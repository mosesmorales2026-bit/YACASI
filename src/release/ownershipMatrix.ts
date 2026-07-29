import {
  OwnershipItem,
} from "../domain/founderHandoff";

export const ownershipMatrix:
  OwnershipItem[] = [
    {
      id: "OWN-001",
      workstream: "Production infrastructure",
      deliverable:
        "Deploy authentication, database, storage, server functions, and secrets.",
      accountableOwner: "Founder",
      responsibleOwner: "Engineering Lead",
      consulted: ["Security", "Product"],
      informed: ["QA", "Operations"],
      status: "blocked",
      dueBeforeLaunch: true,
      blocker:
        "Production environment and provider credentials are not configured.",
    },
    {
      id: "OWN-002",
      workstream: "Mobile release",
      deliverable:
        "Create signed iOS and Android builds and configure distribution.",
      accountableOwner: "Founder",
      responsibleOwner: "Mobile Engineering",
      consulted: ["QA", "Product"],
      informed: ["Operations"],
      status: "blocked",
      dueBeforeLaunch: true,
      blocker:
        "Apple and Google developer accounts, certificates, and final app identifiers are required.",
    },
    {
      id: "OWN-003",
      workstream: "Quality assurance",
      deliverable:
        "Complete critical-path, device, offline, accessibility, and regression testing.",
      accountableOwner: "Founder",
      responsibleOwner: "QA Lead",
      consulted: ["Engineering", "Product"],
      informed: ["Operations"],
      status: "blocked",
      dueBeforeLaunch: true,
      blocker:
        "Signed builds and production-like environment are not available.",
    },
    {
      id: "OWN-004",
      workstream: "Subscriptions",
      deliverable:
        "Configure products, entitlements, trial rules, webhooks, and sandbox tests.",
      accountableOwner: "Founder",
      responsibleOwner: "Engineering Lead",
      consulted: ["Finance", "Product"],
      informed: ["Support"],
      status: "blocked",
      dueBeforeLaunch: true,
      blocker:
        "Store products and RevenueCat production project are not configured.",
    },
    {
      id: "OWN-005",
      workstream: "AI and speech",
      deliverable:
        "Deploy providers, usage controls, budgets, fallbacks, and monitoring.",
      accountableOwner: "Founder",
      responsibleOwner: "Engineering Lead",
      consulted: ["Product", "Security"],
      informed: ["Support", "Finance"],
      status: "blocked",
      dueBeforeLaunch: true,
      blocker:
        "Production provider accounts, billing limits, and server integrations are incomplete.",
    },
    {
      id: "OWN-006",
      workstream: "Privacy and legal",
      deliverable:
        "Publish privacy policy, terms, deletion instructions, and store disclosures.",
      accountableOwner: "Founder",
      responsibleOwner: "Legal/Product",
      consulted: ["Engineering", "Security"],
      informed: ["Support", "Marketing"],
      status: "blocked",
      dueBeforeLaunch: true,
      blocker:
        "Final production data-flow inventory and public URLs are incomplete.",
    },
    {
      id: "OWN-007",
      workstream: "Store submission",
      deliverable:
        "Prepare screenshots, graphics, review accounts, forms, and submission notes.",
      accountableOwner: "Founder",
      responsibleOwner: "Product/Design",
      consulted: ["Engineering", "Legal"],
      informed: ["Marketing", "Support"],
      status: "blocked",
      dueBeforeLaunch: true,
      blocker:
        "Final builds, screenshots, policy URLs, and review credentials are unavailable.",
    },
    {
      id: "OWN-008",
      workstream: "Operations",
      deliverable:
        "Activate monitoring, support routing, incident response, and status communications.",
      accountableOwner: "Founder",
      responsibleOwner: "Operations Lead",
      consulted: ["Engineering", "Support"],
      informed: ["Product", "Marketing"],
      status: "blocked",
      dueBeforeLaunch: true,
      blocker:
        "Production telemetry and support systems are not connected.",
    },
    {
      id: "OWN-009",
      workstream: "Disaster recovery",
      deliverable:
        "Run backup restore, rollback, and provider outage drills.",
      accountableOwner: "Founder",
      responsibleOwner: "Engineering/Operations",
      consulted: ["Security", "QA"],
      informed: ["Product"],
      status: "blocked",
      dueBeforeLaunch: true,
      blocker:
        "Production architecture is not deployed.",
    },
    {
      id: "OWN-010",
      workstream: "Launch decision",
      deliverable:
        "Approve or reject release based on documented evidence.",
      accountableOwner: "Founder",
      responsibleOwner: "Founder",
      consulted: [
        "Engineering",
        "QA",
        "Security",
        "Legal",
        "Operations",
        "Product"
      ],
      informed: ["All stakeholders"],
      status: "owned",
      dueBeforeLaunch: true,
    },
  ];
