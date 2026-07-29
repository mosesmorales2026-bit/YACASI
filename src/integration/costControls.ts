export const productionCostControls = {
  freePlan: {
    aiConversationSessionsPerDay: 1,
    pronunciationMinutesPerDay: 3,
    offlineDownloads: 3,
  },
  premiumPlan: {
    aiConversationSessionsPerDay: 10,
    pronunciationMinutesPerDay: 20,
    offlineDownloads: 70,
  },
  serverControls: [
    "Hard maximum tokens per conversation request",
    "Short rolling context plus structured learner memory",
    "Cache static system instructions",
    "Reject duplicate request identifiers",
    "Per-user daily and monthly usage ledger",
    "Provider timeout and bounded retry policy",
    "Kill switch for AI and transcription",
    "Daily spend alerts at 50%, 75%, and 90% of budget",
  ],
} as const;
