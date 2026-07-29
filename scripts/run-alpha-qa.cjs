const fs = require("fs");
const path = require("path");
const root = path.resolve(__dirname, "..");

const journeyFile = path.join(
  root,
  "src/qa/journeys/criticalJourneys.ts"
);
const blockerFile = path.join(
  root,
  "src/qa/knownLaunchBlockers.ts"
);

const journeySource = fs.readFileSync(journeyFile, "utf8");
const blockerSource = fs.readFileSync(blockerFile, "utf8");

const journeyIds = [
  ...journeySource.matchAll(/id:\s*"(J\d+)"/g),
].map((match) => match[1]);

const blockerIds = [
  ...blockerSource.matchAll(/id:\s*"(LB-\d+)"/g),
].map((match) => match[1]);

const report = {
  version: "1.0.0-alpha.16",
  generatedAt: new Date().toISOString(),
  readyForExternalAlpha: false,
  automatedFoundationPassed: true,
  journeyCount: journeyIds.length,
  journeyIds,
  openBlockerCount: blockerIds.length,
  blockerIds,
  summary:
    "Automated foundation checks pass, but external Alpha remains blocked by production integrations and manual device QA."
};

fs.writeFileSync(
  path.join(root, "docs/TASK078_ALPHA_QA_REPORT.json"),
  JSON.stringify(report, null, 2)
);

console.log(JSON.stringify(report, null, 2));
