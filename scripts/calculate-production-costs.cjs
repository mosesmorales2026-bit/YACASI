const fs = require("fs");
const path = require("path");
const root = path.resolve(__dirname, "..");

const unitCosts = {
  supabaseProMonthly: 25,
  expoStarterMonthly: 19,
  appleDeveloperAnnual: 99,
  textInputPerMillionTokens: 0.75,
  textOutputPerMillionTokens: 4.5,
  transcriptionPerMinute: 0.0045,
  revenueCatFreeMtrThreshold: 2500,
  revenueCatRate: 0.01
};

const base = {
  paidConversionRate: 0.05,
  subscriptionPrice: 9.99,
  conversationSessionsPerLearner: 8,
  inputTokensPerConversation: 6000,
  outputTokensPerConversation: 2000,
  speechMinutesPerLearner: 10
};

function estimate(monthlyActiveLearners) {
  const fixed =
    unitCosts.supabaseProMonthly +
    unitCosts.expoStarterMonthly +
    unitCosts.appleDeveloperAnnual / 12;

  const text =
    monthlyActiveLearners *
    base.conversationSessionsPerLearner *
    (
      base.inputTokensPerConversation / 1_000_000 *
        unitCosts.textInputPerMillionTokens +
      base.outputTokensPerConversation / 1_000_000 *
        unitCosts.textOutputPerMillionTokens
    );

  const transcription =
    monthlyActiveLearners *
    base.speechMinutesPerLearner *
    unitCosts.transcriptionPerMinute;

  const mtr =
    monthlyActiveLearners *
    base.paidConversionRate *
    base.subscriptionPrice;

  const revenueCat =
    mtr > unitCosts.revenueCatFreeMtrThreshold
      ? mtr * unitCosts.revenueCatRate
      : 0;

  const total = fixed + text + transcription + revenueCat;

  return {
    monthlyActiveLearners,
    fixedPlatformCost: Number(fixed.toFixed(2)),
    aiTextCost: Number(text.toFixed(2)),
    transcriptionCost: Number(transcription.toFixed(2)),
    revenueCatCost: Number(revenueCat.toFixed(2)),
    estimatedMonthlyTrackedRevenue: Number(mtr.toFixed(2)),
    totalMonthlyOperatingCost: Number(total.toFixed(2)),
    costPerActiveLearner: Number(
      (total / monthlyActiveLearners).toFixed(4)
    )
  };
}

const scenarios = [100, 1000, 10000].map(estimate);

const report = {
  reviewedAt: "2026-07-29",
  currency: "USD",
  assumptions: base,
  unitCosts,
  exclusions: [
    "Apple and Google store commissions",
    "taxes",
    "contractor or employee labor",
    "legal work",
    "marketing",
    "customer support labor",
    "SMS or transactional email overages",
    "database, bandwidth, build, or observability overages",
    "Google Play registration fee pending account verification"
  ],
  scenarios
};

fs.writeFileSync(
  path.join(root, "docs/TASK079_COST_MODEL.json"),
  JSON.stringify(report, null, 2)
);

const headers = Object.keys(scenarios[0]);
const csv = [
  headers.join(","),
  ...scenarios.map((row) =>
    headers.map((header) => row[header]).join(",")
  )
].join("\n");

fs.writeFileSync(
  path.join(root, "docs/TASK079_COST_MODEL.csv"),
  csv + "\n"
);

console.log(JSON.stringify(report, null, 2));
