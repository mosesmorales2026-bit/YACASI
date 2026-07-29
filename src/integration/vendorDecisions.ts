import { VendorDecision } from "../domain/integration";

export const productionVendorDecisions: VendorDecision[] = [
  {
    capability: "Database, authentication, storage, and Edge Functions",
    selectedVendor: "Supabase",
    selectedProduct: "Pro",
    status: "selected",
    rationale:
      "The application already uses Postgres, Row Level Security, Auth, Storage, RPC functions, and Edge Functions. Migrating would add risk without a clear Alpha benefit.",
    alternatives: ["Firebase", "AWS Amplify", "Custom PostgreSQL"],
    productionRequirement:
      "Create separate preview and production projects, apply migrations in order, verify RLS, backups, rate limits, and deletion behavior.",
    costBasis:
      "$25 per month starting price for Pro as reviewed July 29, 2026.",
    reviewedAt: "2026-07-29",
  },
  {
    capability: "Mobile builds, submission, OTA updates, and credentials",
    selectedVendor: "Expo",
    selectedProduct: "EAS Starter",
    status: "selected",
    rationale:
      "Starter is sufficient for an owner-led launch and provides priority build credit without the $199 team plan.",
    alternatives: ["EAS Free", "EAS Production", "Manual native CI"],
    productionRequirement:
      "Upgrade only when build concurrency, support, or more than 3,000 update MAUs materially requires it.",
    costBasis:
      "$19 per month plus overages as reviewed July 29, 2026.",
    reviewedAt: "2026-07-29",
  },
  {
    capability: "Cross-platform subscriptions and entitlements",
    selectedVendor: "RevenueCat",
    selectedProduct: "Pro usage pricing",
    status: "selected",
    rationale:
      "It reduces store receipt, restoration, entitlement, and webhook complexity across Apple and Google.",
    alternatives: ["Direct StoreKit and Google Billing", "Adapty", "Qonversion"],
    productionRequirement:
      "Configure products, offerings, entitlement IDs, webhooks, sandbox accounts, expiration, refund, and restoration tests.",
    costBasis:
      "Free through $2,500 monthly tracked revenue, then 1% of tracked revenue as reviewed July 29, 2026.",
    reviewedAt: "2026-07-29",
  },
  {
    capability: "AI conversation generation and structured corrections",
    selectedVendor: "OpenAI",
    selectedProduct: "gpt-5.4-mini",
    status: "selected",
    rationale:
      "A small text model is substantially less expensive than realtime audio and supports structured corrections, summaries, and learner-memory extraction.",
    alternatives: ["Anthropic", "Google Gemini", "Self-hosted model"],
    productionRequirement:
      "Invoke only through a server function, enforce token limits, schema validation, safety filters, retry policy, and per-plan usage limits.",
    costBasis:
      "$0.75 per 1M input tokens and $4.50 per 1M output tokens for standard short-context pricing reviewed July 29, 2026.",
    reviewedAt: "2026-07-29",
  },
  {
    capability: "Recorded speech transcription",
    selectedVendor: "OpenAI",
    selectedProduct: "gpt-transcribe",
    status: "selected",
    rationale:
      "Recorded transcription is inexpensive and fits the existing upload-then-score workflow.",
    alternatives: ["gpt-4o-mini-transcribe", "Deepgram", "AssemblyAI"],
    productionRequirement:
      "Use short recordings, secure temporary audio storage, deletion after processing, confidence checks, and retry limits.",
    costBasis:
      "$0.0045 per audio minute reviewed July 29, 2026.",
    reviewedAt: "2026-07-29",
  },
  {
    capability: "Full realtime voice conversation",
    selectedVendor: "OpenAI",
    selectedProduct: "gpt-realtime-2.1-mini",
    status: "deferred",
    rationale:
      "Realtime voice improves immersion but increases cost, latency complexity, interruption handling, and QA scope. Recorded speaking practice should launch first.",
    alternatives: ["gpt-realtime-2.1", "Separate STT + text model + TTS"],
    productionRequirement:
      "Run a controlled premium-only experiment after recorded speech retention and paid conversion are known.",
    costBasis:
      "Audio pricing reviewed at $10 per 1M input audio tokens and $20 per 1M output audio tokens on July 29, 2026.",
    reviewedAt: "2026-07-29",
  },
  {
    capability: "Crash reporting",
    selectedVendor: "Expo",
    selectedProduct: "Observe initially",
    status: "selected",
    rationale:
      "The release already uses EAS and includes a privacy-safe crash-report contract. One platform reduces launch complexity.",
    alternatives: ["Sentry", "Bugsnag", "Firebase Crashlytics"],
    productionRequirement:
      "Verify symbolication, source maps, data redaction, retention, alerts, and production incident ownership.",
    costBasis:
      "Included allowances depend on the selected EAS plan; usage must be monitored.",
    reviewedAt: "2026-07-29",
  },
];
