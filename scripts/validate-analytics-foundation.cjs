const fs = require("fs");
const path = require("path");
const root = path.resolve(__dirname, "..");

const required = [
  "src/domain/analytics.ts",
  "src/services/analytics/eventTaxonomy.ts",
  "src/services/analytics/validateAnalyticsEvent.ts",
  "src/services/analytics/analyticsConsentRepository.ts",
  "src/services/analytics/analyticsRepository.ts",
  "src/services/analytics/analyticsClient.ts",
  "src/services/analytics/funnelCalculator.ts",
  "src/services/analytics/productHealth.ts",
  "src/services/analytics/analyticsDashboardRepository.ts",
  "src/hooks/useAnalyticsConsent.ts",
  "app/settings/privacy.tsx",
  "app/admin/analytics.tsx",
  "supabase/migrations/012_analytics_and_product_health.sql"
];

const errors = [];

for (const rel of required) {
  if (!fs.existsSync(path.join(root, rel))) {
    errors.push(`Missing ${rel}`);
  }
}

const taxonomy = fs.readFileSync(
  path.join(root, "src/services/analytics/eventTaxonomy.ts"),
  "utf8"
);
const client = fs.readFileSync(
  path.join(root, "src/services/analytics/analyticsClient.ts"),
  "utf8"
);
const funnel = fs.readFileSync(
  path.join(root, "src/services/analytics/funnelCalculator.ts"),
  "utf8"
);
const health = fs.readFileSync(
  path.join(root, "src/services/analytics/productHealth.ts"),
  "utf8"
);
const migration = fs.readFileSync(
  path.join(root, "supabase/migrations/012_analytics_and_product_health.sql"),
  "utf8"
);

for (const event of [
  "onboarding_completed",
  "placement_completed",
  "mission_completed",
  "daily_practice_completed",
  "ai_conversation_completed",
  "speech_assessment_completed",
  "subscription_started",
  "sync_completed",
]) {
  if (!taxonomy.includes(`${event}:`)) {
    errors.push(`Missing event taxonomy entry: ${event}`);
  }
}

if (!client.includes("getAnalyticsConsent")) {
  errors.push("Analytics consent gate missing");
}
if (!client.includes("enqueueSyncOperation")) {
  errors.push("Offline analytics queue integration missing");
}
if (!funnel.includes("buildActivationFunnel")) {
  errors.push("Activation funnel calculation missing");
}
if (!health.includes("sevenDayRetentionRate")) {
  errors.push("Retention metric missing");
}
if (!health.includes("offlineSyncSuccessRate")) {
  errors.push("Reliability metric missing");
}
if (!migration.includes("analytics_events")) {
  errors.push("Analytics events table missing");
}
if (!migration.includes("analytics_consent")) {
  errors.push("Analytics consent table missing");
}
if (!migration.includes("get_product_health_summary")) {
  errors.push("Product health summary function missing");
}

const report = {
  passed: errors.length === 0,
  errorCount: errors.length,
  checkedFiles: required.length,
  errors,
  generatedAt: new Date().toISOString()
};

fs.writeFileSync(
  path.join(root, "docs/TASK074_ANALYTICS_VALIDATION.json"),
  JSON.stringify(report, null, 2)
);

console.log(JSON.stringify(report, null, 2));
if (errors.length) process.exit(1);
