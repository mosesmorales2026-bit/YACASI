const fs = require("fs");
const path = require("path");
const root = path.resolve(__dirname, "..");

const required = [
  "src/domain/businessModel.ts",
  "src/business/subscriptionTiers.ts",
  "src/business/featureEntitlements.ts",
  "src/business/pricingRules.ts",
  "src/business/unitEconomics.ts",
  "src/business/kpis.ts",
  "src/business/pricingExperiments.ts",
  "src/business/referrals.ts",
  "src/business/storeProducts.ts",
  "docs/TASK080_MARKET_BENCHMARKS.json",
  "docs/TASK080_PRICING_STRATEGY.md",
  "docs/TASK080_UNIT_ECONOMICS_EXPLANATION.md",
  "docs/TASK080_BUSINESS_MODEL.md",
  "docs/TASK080_UNIT_ECONOMICS.json",
  "docs/TASK080_REVENUE_SCENARIOS.json"
];

const errors = [];

for (const rel of required) {
  if (!fs.existsSync(path.join(root, rel))) {
    errors.push(`Missing ${rel}`);
  }
}

const tiers = fs.readFileSync(
  path.join(root, "src/business/subscriptionTiers.ts"),
  "utf8"
);
const pricing = fs.readFileSync(
  path.join(root, "src/business/pricingRules.ts"),
  "utf8"
);
const economics = fs.readFileSync(
  path.join(root, "src/business/unitEconomics.ts"),
  "utf8"
);
const products = fs.readFileSync(
  path.join(root, "src/business/storeProducts.ts"),
  "utf8"
);
const referrals = fs.readFileSync(
  path.join(root, "src/business/referrals.ts"),
  "utf8"
);
const benchmarks = JSON.parse(
  fs.readFileSync(
    path.join(root, "docs/TASK080_MARKET_BENCHMARKS.json"),
    "utf8"
  )
);
const unitReport = JSON.parse(
  fs.readFileSync(
    path.join(root, "docs/TASK080_UNIT_ECONOMICS.json"),
    "utf8"
  )
);
const revenue = JSON.parse(
  fs.readFileSync(
    path.join(root, "docs/TASK080_REVENUE_SCENARIOS.json"),
    "utf8"
  )
);

for (const tier of [
  'id: "free"',
  'id: "pro"',
  'id: "family"',
  'id: "teams"',
]) {
  if (!tiers.includes(tier)) {
    errors.push(`Missing tier definition: ${tier}`);
  }
}

if (!tiers.includes('launchStatus: "deferred"')) {
  errors.push("Deferred tiers are not identified");
}
if (!pricing.includes("proMonthly: 9.99")) {
  errors.push("Monthly launch price missing");
}
if (!pricing.includes("proAnnual: 69.99")) {
  errors.push("Annual launch price missing");
}
if (!pricing.includes("lifetimePlan")) {
  errors.push("Lifetime-plan decision missing");
}
if (!economics.includes("estimatedLtv")) {
  errors.push("LTV calculation missing");
}
if (!economics.includes("estimatedCacPaybackMonths")) {
  errors.push("CAC payback calculation missing");
}
if (!products.includes("yacasi_pro")) {
  errors.push("Store entitlement missing");
}
if (!referrals.includes('launchStatus: "deferred"')) {
  errors.push("Referral launch decision missing");
}
if (!Array.isArray(benchmarks.benchmarks) ||
    benchmarks.benchmarks.length < 6) {
  errors.push("Market benchmark registry incomplete");
}
if (!Array.isArray(unitReport.scenarios) ||
    unitReport.scenarios.length !== 3) {
  errors.push("Unit economics scenarios incomplete");
}
if (!Array.isArray(revenue.scenarios) ||
    revenue.scenarios.length !== 3) {
  errors.push("Revenue scenarios incomplete");
}

const report = {
  passed: errors.length === 0,
  errorCount: errors.length,
  checkedFiles: required.length,
  tierCount: 4,
  launchTierCount: 2,
  benchmarkCount: benchmarks.benchmarks.length,
  unitEconomicsScenarioCount:
    unitReport.scenarios.length,
  revenueScenarioCount:
    revenue.scenarios.length,
  errors,
  generatedAt: new Date().toISOString()
};

fs.writeFileSync(
  path.join(root, "docs/TASK080_BUSINESS_VALIDATION.json"),
  JSON.stringify(report, null, 2)
);

console.log(JSON.stringify(report, null, 2));
if (errors.length) process.exit(1);
