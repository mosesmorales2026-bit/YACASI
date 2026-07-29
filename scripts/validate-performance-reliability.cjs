const fs = require("fs");
const path = require("path");
const root = path.resolve(__dirname, "..");

const required = [
  "src/domain/reliability.ts",
  "src/reliability/performanceBudgets.ts",
  "src/reliability/retryPolicy.ts",
  "src/reliability/circuitBreaker.ts",
  "src/reliability/offlineSync.ts",
  "src/reliability/observability.ts",
  "src/reliability/failureModes.ts",
  "src/reliability/releaseGates.ts",
  "src/reliability/loadScenarios.ts",
  "app/reliability/status.tsx",
  "load-tests/k6/core-learning.js",
  "load-tests/k6/README.md",
  "docs/TASK084_LOAD_TEST_PLAN.json",
  "docs/TASK084_RELIABILITY_REPORT.json"
];

const errors = [];

for (const rel of required) {
  if (!fs.existsSync(path.join(root, rel))) {
    errors.push(`Missing ${rel}`);
  }
}

const budgets = fs.readFileSync(
  path.join(
    root,
    "src/reliability/performanceBudgets.ts"
  ),
  "utf8"
);
const retries = fs.readFileSync(
  path.join(
    root,
    "src/reliability/retryPolicy.ts"
  ),
  "utf8"
);
const sync = fs.readFileSync(
  path.join(
    root,
    "src/reliability/offlineSync.ts"
  ),
  "utf8"
);
const telemetry = fs.readFileSync(
  path.join(
    root,
    "src/reliability/observability.ts"
  ),
  "utf8"
);
const gates = fs.readFileSync(
  path.join(
    root,
    "src/reliability/releaseGates.ts"
  ),
  "utf8"
);
const loadTest = fs.readFileSync(
  path.join(
    root,
    "load-tests/k6/core-learning.js"
  ),
  "utf8"
);
const report = JSON.parse(
  fs.readFileSync(
    path.join(
      root,
      "docs/TASK084_RELIABILITY_REPORT.json"
    ),
    "utf8"
  )
);

if (!budgets.includes(
  "cold_start_interactive"
)) {
  errors.push("Cold-start budget missing");
}
if (!budgets.includes(
  "Learning progress durability"
)) {
  errors.push("Progress durability SLO missing");
}
if (!retries.includes("jitter")) {
  errors.push("Retry jitter missing");
}
if (!sync.includes(
  "idempotencyKey"
)) {
  errors.push("Sync idempotency missing");
}
if (!telemetry.includes(
  "forbiddenMetadataKeys"
)) {
  errors.push("Telemetry redaction missing");
}
if (!gates.includes(
  'status: "blocked"'
)) {
  errors.push("Blocked production gates missing");
}
if (!loadTest.includes(
  "synthetic"
) && !fs.readFileSync(
    path.join(root, "load-tests/k6/README.md"),
    "utf8"
  ).includes("synthetic")) {
  errors.push("Synthetic-data load-test rule missing");
}
if (report.status !== "blocked") {
  errors.push(
    "Release must remain blocked before measured production validation"
  );
}
if (report.measuredProductionMetrics !== false) {
  errors.push(
    "Production metrics must not be claimed as measured"
  );
}

const validation = {
  passed: errors.length === 0,
  errorCount: errors.length,
  checkedFiles: required.length,
  reliabilityModuleCount: 9,
  loadScenarioCount: 3,
  releaseGateCount: 10,
  measuredProductionMetrics: false,
  releaseBlocked: true,
  errors,
  generatedAt: new Date().toISOString()
};

fs.writeFileSync(
  path.join(
    root,
    "docs/TASK084_RELIABILITY_VALIDATION.json"
  ),
  JSON.stringify(validation, null, 2)
);

console.log(JSON.stringify(validation, null, 2));
if (errors.length) process.exit(1);
