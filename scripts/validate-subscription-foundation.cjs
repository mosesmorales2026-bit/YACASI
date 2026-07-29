const fs = require("fs");
const path = require("path");
const root = path.resolve(__dirname, "..");

const required = [
  "src/config/subscriptionPlans.ts",
  "src/domain/subscription.ts",
  "src/services/subscription/usageRepository.ts",
  "src/services/subscription/subscriptionRepository.ts",
  "src/services/subscription/accessGuard.ts",
  "src/services/subscription/usageGate.ts",
  "src/services/subscription/billingProvider.ts",
  "src/services/subscription/mockBillingProvider.ts",
  "src/services/subscription/paywallCopy.ts",
  "src/services/subscription/requireEntitlement.ts",
  "src/hooks/useSubscription.ts",
  "app/upgrade.tsx",
  "app/paywall.tsx",
  "supabase/migrations/004_subscriptions_and_usage.sql"
];

const errors = [];
for (const rel of required) {
  if (!fs.existsSync(path.join(root, rel))) errors.push(`Missing ${rel}`);
}

const plans = fs.readFileSync(path.join(root, "src/config/subscriptionPlans.ts"), "utf8");
const guard = fs.readFileSync(path.join(root, "src/services/subscription/accessGuard.ts"), "utf8");
const usageGate = fs.readFileSync(path.join(root, "src/services/subscription/usageGate.ts"), "utf8");
const migration = fs.readFileSync(path.join(root, "supabase/migrations/004_subscriptions_and_usage.sql"), "utf8");
const upgrade = fs.readFileSync(path.join(root, "app/upgrade.tsx"), "utf8");

if (!plans.includes("14.99") || !plans.includes("119.99")) errors.push("Pro pricing is missing");
if (!guard.includes("mission_limit_reached")) errors.push("Mission limit decision missing");
if (!guard.includes("conversation_limit_reached")) errors.push("Conversation limit decision missing");
if (!guard.includes("entitlement_required")) errors.push("Entitlement gate missing");
if (!usageGate.includes("incrementDailyUsage")) errors.push("Usage is not incremented after access");
if (!migration.includes("subscriptions")) errors.push("Subscriptions table missing");
if (!migration.includes("daily_usage")) errors.push("Daily usage table missing");
if (!upgrade.includes("mockBillingProvider")) errors.push("Upgrade screen is not wired to billing contract");

const report = {
  passed: errors.length === 0,
  errorCount: errors.length,
  checkedFiles: required.length,
  errors,
  generatedAt: new Date().toISOString()
};

fs.writeFileSync(
  path.join(root, "docs/TASK066_SUBSCRIPTION_VALIDATION.json"),
  JSON.stringify(report, null, 2)
);
console.log(JSON.stringify(report, null, 2));
if (errors.length) process.exit(1);
