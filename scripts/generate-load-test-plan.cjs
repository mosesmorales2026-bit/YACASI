const fs = require("fs");
const path = require("path");
const root = path.resolve(__dirname, "..");

const plan = {
  generatedAt: new Date().toISOString(),
  environment: "isolated-load-test",
  syntheticDataOnly: true,
  scenarios: [
    {
      id: "LT-001",
      name: "Alpha morning practice burst",
      virtualUsers: 250,
      durationMinutes: 20
    },
    {
      id: "LT-002",
      name: "AI tutor concurrency",
      virtualUsers: 100,
      durationMinutes: 15
    },
    {
      id: "LT-003",
      name: "Entitlement verification burst",
      virtualUsers: 500,
      durationMinutes: 10
    }
  ],
  prerequisites: [
    "Isolated environment",
    "Synthetic learners",
    "Provider limits reviewed",
    "Dashboards active",
    "Rollback owner available"
  ],
  warning:
    "This is a load-test plan, not evidence that load testing has been executed."
};

fs.writeFileSync(
  path.join(
    root,
    "docs/TASK084_LOAD_TEST_PLAN.json"
  ),
  JSON.stringify(plan, null, 2)
);

console.log(JSON.stringify(plan, null, 2));
