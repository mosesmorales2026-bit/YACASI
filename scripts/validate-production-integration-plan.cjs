const fs = require("fs");
const path = require("path");
const root = path.resolve(__dirname, "..");

const required = [
  "src/domain/integration.ts",
  "src/integration/vendorDecisions.ts",
  "src/integration/costModel.ts",
  "src/integration/implementationSequence.ts",
  "src/integration/costControls.ts",
  "scripts/calculate-production-costs.cjs",
  "docs/TASK079_VENDOR_SOURCE_REGISTRY.json",
  "docs/TASK079_PRODUCTION_VENDOR_DECISIONS.md",
  "docs/TASK079_COST_MODEL_EXPLANATION.md"
];

const errors = [];

for (const rel of required) {
  if (!fs.existsSync(path.join(root, rel))) {
    errors.push(`Missing ${rel}`);
  }
}

const vendors = fs.readFileSync(
  path.join(root, "src/integration/vendorDecisions.ts"),
  "utf8"
);
const sequence = fs.readFileSync(
  path.join(root, "src/integration/implementationSequence.ts"),
  "utf8"
);
const controls = fs.readFileSync(
  path.join(root, "src/integration/costControls.ts"),
  "utf8"
);
const sources = JSON.parse(
  fs.readFileSync(
    path.join(root, "docs/TASK079_VENDOR_SOURCE_REGISTRY.json"),
    "utf8"
  )
);

for (const vendor of [
  "Supabase",
  "Expo",
  "RevenueCat",
  "OpenAI",
]) {
  if (!vendors.includes(vendor)) {
    errors.push(`Missing vendor decision: ${vendor}`);
  }
}

if (!vendors.includes('status: "deferred"')) {
  errors.push("No explicitly deferred vendor capability found");
}
if (!sequence.includes("phase: 8")) {
  errors.push("Eight-phase implementation sequence missing");
}
if (!controls.includes("Kill switch")) {
  errors.push("AI cost kill switch missing");
}
if (!controls.includes("Daily spend alerts")) {
  errors.push("Spend alert controls missing");
}
if (!Array.isArray(sources.sources) || sources.sources.length < 5) {
  errors.push("Vendor source registry is incomplete");
}

const costModel = JSON.parse(
  fs.readFileSync(
    path.join(root, "docs/TASK079_COST_MODEL.json"),
    "utf8"
  )
);

if (costModel.scenarios.length !== 3) {
  errors.push("Expected three cost scenarios");
}
if (
  !costModel.scenarios.every(
    (scenario) =>
      scenario.totalMonthlyOperatingCost > 0
  )
) {
  errors.push("Cost scenarios are invalid");
}

const report = {
  passed: errors.length === 0,
  errorCount: errors.length,
  checkedFiles: required.length,
  vendorSourceCount: sources.sources.length,
  costScenarioCount: costModel.scenarios.length,
  errors,
  generatedAt: new Date().toISOString()
};

fs.writeFileSync(
  path.join(root, "docs/TASK079_INTEGRATION_VALIDATION.json"),
  JSON.stringify(report, null, 2)
);

console.log(JSON.stringify(report, null, 2));
if (errors.length) process.exit(1);
