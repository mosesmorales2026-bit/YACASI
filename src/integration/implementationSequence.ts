export const productionImplementationSequence = [
  {
    phase: 1,
    title: "Create production ownership and accounts",
    exitCriteria: [
      "Business-owned domain and support email",
      "Apple Developer membership active",
      "Google Play organization account active",
      "Supabase, Expo, RevenueCat, and OpenAI accounts owned by the business",
      "Two-factor authentication and recovery owners documented",
    ],
  },
  {
    phase: 2,
    title: "Provision preview and production infrastructure",
    exitCriteria: [
      "Separate Supabase preview and production projects",
      "All migrations applied in order",
      "RLS and deletion tests passed",
      "Secrets stored in EAS and server environments",
      "No service-role key exists in the mobile bundle",
    ],
  },
  {
    phase: 3,
    title: "Connect server-side AI and transcription",
    exitCriteria: [
      "Conversation endpoint uses gpt-5.4-mini through Edge Functions",
      "Transcription endpoint uses gpt-transcribe",
      "Schema validation and safety checks enforced",
      "Audio retention and deletion verified",
      "Usage limits and cost telemetry enabled",
    ],
  },
  {
    phase: 4,
    title: "Configure subscriptions",
    exitCriteria: [
      "Monthly and annual products created in Apple and Google",
      "RevenueCat offering and premium entitlement configured",
      "Webhooks verify purchase, renewal, refund, and expiration",
      "Purchase and restore journeys pass on both stores",
    ],
  },
  {
    phase: 5,
    title: "Complete privacy, deletion, and support operations",
    exitCriteria: [
      "Privacy policy, terms, and support pages published",
      "Destructive account deletion executor deployed",
      "Grace period and cancellation rules documented",
      "Support ownership and response targets defined",
    ],
  },
  {
    phase: 6,
    title: "Configure notifications and observability",
    exitCriteria: [
      "APNs and FCM credentials active",
      "Push token lifecycle tested",
      "Crash reports symbolicated and redacted",
      "Production alerts and incident ownership configured",
    ],
  },
  {
    phase: 7,
    title: "Run signed-build QA",
    exitCriteria: [
      "All 13 critical journeys pass",
      "VoiceOver and TalkBack passes documented",
      "Offline and network-recovery tests pass",
      "No blocker or critical issue remains open",
    ],
  },
  {
    phase: 8,
    title: "Limited external Alpha",
    exitCriteria: [
      "Invite-only cohort launched",
      "Daily cost and reliability monitoring active",
      "Feedback reviewed at least twice weekly",
      "Expansion decision based on retention, completion, cost, and safety data",
    ],
  },
] as const;
