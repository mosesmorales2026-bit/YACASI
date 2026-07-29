const fs = require("fs");
const path = require("path");
const root = path.resolve(__dirname, "..");

const required = [
  "src/domain/qa.ts",
  "src/qa/fixtures/alphaLearners.ts",
  "src/qa/fixtures/alphaData.ts",
  "src/qa/journeys/criticalJourneys.ts",
  "src/qa/evaluateAlphaQa.ts",
  "src/qa/knownLaunchBlockers.ts",
  "scripts/run-alpha-qa.cjs",
  "qa/ALPHA_TEST_MATRIX.md",
  "qa/BUG_SEVERITY_GUIDE.md",
  "qa/TEST_ACCOUNT_PLAN.md",
  "docs/TASK078_LAUNCH_BLOCKER_REPORT.md"
];

const errors = [];

for (const rel of required) {
  if (!fs.existsSync(path.join(root, rel))) {
    errors.push(`Missing ${rel}`);
  }
}

const journeys = fs.readFileSync(
  path.join(root, "src/qa/journeys/criticalJourneys.ts"),
  "utf8"
);
const blockers = fs.readFileSync(
  path.join(root, "src/qa/knownLaunchBlockers.ts"),
  "utf8"
);
const evaluator = fs.readFileSync(
  path.join(root, "src/qa/evaluateAlphaQa.ts"),
  "utf8"
);
const report = fs.readFileSync(
  path.join(root, "docs/TASK078_LAUNCH_BLOCKER_REPORT.md"),
  "utf8"
);

const journeyIds = [
  ...journeys.matchAll(/id:\s*"(J\d+)"/g),
].map((match) => match[1]);

if (journeyIds.length !== 13) {
  errors.push(
    `Expected 13 critical journeys, found ${journeyIds.length}`
  );
}

for (const requiredJourney of [
  "registration",
  "placement",
  "mission",
  "conversation",
  "pronunciation",
  "subscription",
  "offline",
  "notification",
  "deletion",
  "accessibility",
]) {
  if (!journeys.toLowerCase().includes(requiredJourney)) {
    errors.push(
      `Critical journey coverage missing: ${requiredJourney}`
    );
  }
}

if (!blockers.includes('status: "open"')) {
  errors.push("Known open launch blockers missing");
}
if (!evaluator.includes("readyForExternalAlpha")) {
  errors.push("External Alpha readiness decision missing");
}
if (!report.includes("Not ready for external Alpha distribution")) {
  errors.push("Launch-blocker decision missing");
}

const validation = {
  passed: errors.length === 0,
  errorCount: errors.length,
  checkedFiles: required.length,
  criticalJourneyCount: journeyIds.length,
  errors,
  generatedAt: new Date().toISOString()
};

fs.writeFileSync(
  path.join(root, "docs/TASK078_E2E_VALIDATION.json"),
  JSON.stringify(validation, null, 2)
);

console.log(JSON.stringify(validation, null, 2));
if (errors.length) process.exit(1);
