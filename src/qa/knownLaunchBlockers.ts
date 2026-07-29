import { LaunchBlocker } from "../domain/qa";

export const knownLaunchBlockers: LaunchBlocker[] = [
  {
    id: "LB-001",
    title: "Production AI and speech providers are not connected",
    severity: "blocker",
    category: "learning",
    status: "open",
    sourceJourneyId: "J05",
    evidence:
      "Conversation and speech Alpha implementations use deterministic provider contracts.",
    requiredAction:
      "Connect production providers, secure server credentials, rate limits, and failure handling.",
    ownerRole: "Engineering",
  },
  {
    id: "LB-002",
    title: "Store subscription products are not configured",
    severity: "blocker",
    category: "subscription",
    status: "open",
    sourceJourneyId: "J07",
    evidence:
      "RevenueCat and store product identifiers remain deployment placeholders.",
    requiredAction:
      "Configure Apple and Google products, RevenueCat entitlements, webhooks, and sandbox tests.",
    ownerRole: "Engineering / Product",
  },
  {
    id: "LB-003",
    title: "Account deletion executor is intentionally non-destructive",
    severity: "blocker",
    category: "privacy",
    status: "open",
    sourceJourneyId: "J11",
    evidence:
      "The deployed contract returns processed false and does not remove learner records.",
    requiredAction:
      "Implement identity verification, grace period, ordered deletion, receipts, and Auth deletion last.",
    ownerRole: "Engineering / Legal",
  },
  {
    id: "LB-004",
    title: "Push notification credentials are not configured",
    severity: "critical",
    category: "notifications",
    status: "open",
    sourceJourneyId: "J09",
    evidence:
      "APNs and FCM credentials are not included in the Alpha package.",
    requiredAction:
      "Configure APNs, FCM, device-token handling, delivery receipts, and physical-device tests.",
    ownerRole: "Engineering",
  },
  {
    id: "LB-005",
    title: "Legal and support URLs are placeholders",
    severity: "blocker",
    category: "release",
    status: "open",
    sourceJourneyId: "J13",
    evidence:
      "Store metadata uses example.com URLs.",
    requiredAction:
      "Publish privacy policy, terms, and support pages and update app/store metadata.",
    ownerRole: "Legal / Product",
  },
  {
    id: "LB-006",
    title: "No physical-device accessibility certification completed",
    severity: "critical",
    category: "accessibility",
    status: "open",
    sourceJourneyId: "J12",
    evidence:
      "Automated accessibility foundation exists, but VoiceOver, TalkBack, keyboard, and switch tests remain manual.",
    requiredAction:
      "Complete and document iOS and Android accessibility test passes.",
    ownerRole: "QA / Design",
  },
  {
    id: "LB-007",
    title: "Production database migrations are not verified",
    severity: "blocker",
    category: "release",
    status: "open",
    sourceJourneyId: "J13",
    evidence:
      "Migrations are packaged but no production deployment receipt is available.",
    requiredAction:
      "Apply all migrations in order, verify RLS, backups, and rollback procedures.",
    ownerRole: "Engineering",
  },
];
