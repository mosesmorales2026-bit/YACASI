const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const root = path.resolve(__dirname, "..");

const files = [
  "package.json",
  "release-manifest.json",
  "docs/TASK089_RC3.md",
  "docs/TASK089_GOLD_MASTER_CHECKLIST.md",
  "docs/TASK089_FINAL_PRODUCTION_SIGNOFF.md",
  "docs/TASK089_DISASTER_RECOVERY_PLAN.md"
];

const checksums = {};
for (const rel of files) {
  const full = path.join(root, rel);
  const bytes = fs.readFileSync(full);
  checksums[rel] = crypto
    .createHash("sha256")
    .update(bytes)
    .digest("hex");
}

const report = {
  generatedAt: new Date().toISOString(),
  version: "1.0.0-rc.3",
  productionApproved: false,
  goldMasterReady: false,
  signoffsApproved: false,
  disasterRecoveryValidated: false,
  signedBuildsCreated: false,
  storeSubmissionReady: false,
  checksums,
  warning:
    "This is an internal Gold Master preparation package, not an approved production release."
};

fs.writeFileSync(
  path.join(
    root,
    "docs/TASK089_GOLD_MASTER_PACKAGE.json"
  ),
  JSON.stringify(report, null, 2)
);

console.log(JSON.stringify(report, null, 2));
