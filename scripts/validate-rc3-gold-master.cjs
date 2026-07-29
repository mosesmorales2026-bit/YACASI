const fs = require("fs");
const path = require("path");
const root = path.resolve(__dirname, "..");

const required = [
  "src/domain/goldMaster.ts",
  "src/release/productionSignoff.ts",
  "src/release/disasterRecovery.ts",
  "src/release/goldMasterDecision.ts",
  "docs/TASK089_DISASTER_RECOVERY_PLAN.md",
  "docs/TASK089_FINAL_PRODUCTION_SIGNOFF.md",
  "docs/TASK089_GOLD_MASTER_CHECKLIST.md",
  "docs/TASK089_GOLD_MASTER_PACKAGE.json"
];

const errors = [];
for (const rel of required) {
  if (!fs.existsSync(path.join(root, rel))) {
    errors.push(`Missing ${rel}`);
  }
}

const pkg = JSON.parse(
  fs.readFileSync(
    path.join(root, "package.json"),
    "utf8"
  )
);

const gm = JSON.parse(
  fs.readFileSync(
    path.join(
      root,
      "docs/TASK089_GOLD_MASTER_PACKAGE.json"
    ),
    "utf8"
  )
);

if (pkg.version !== "1.0.0-rc.3") {
  errors.push("RC3 version mismatch");
}
if (gm.productionApproved !== false) {
  errors.push(
    "Production approval must remain false"
  );
}
if (gm.goldMasterReady !== false) {
  errors.push(
    "Gold Master readiness must remain false"
  );
}
if (gm.disasterRecoveryValidated !== false) {
  errors.push(
    "Disaster recovery must not be marked validated"
  );
}
if (
  Object.keys(gm.checksums ?? {}).length < 6
) {
  errors.push(
    "Gold Master checksums are incomplete"
  );
}

const report = {
  passed: errors.length === 0,
  errorCount: errors.length,
  checkedFiles: required.length,
  version: pkg.version,
  productionApproved:
    gm.productionApproved,
  goldMasterReady:
    gm.goldMasterReady,
  disasterRecoveryValidated:
    gm.disasterRecoveryValidated,
  checksumCount:
    Object.keys(gm.checksums ?? {}).length,
  errors,
  generatedAt:
    new Date().toISOString()
};

fs.writeFileSync(
  path.join(
    root,
    "docs/TASK089_RC3_VALIDATION.json"
  ),
  JSON.stringify(report, null, 2)
);

console.log(JSON.stringify(report, null, 2));
if (errors.length) process.exit(1);
