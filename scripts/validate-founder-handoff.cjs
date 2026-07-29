const fs = require("fs");
const path = require("path");
const root = path.resolve(__dirname, "..");

const required = [
  "src/domain/founderHandoff.ts",
  "src/release/ownershipMatrix.ts",
  "src/release/launchExecutionBoard.ts",
  "src/release/founderHandoffDecision.ts",
  "docs/TASK090_EXECUTIVE_HANDOFF.md",
  "docs/TASK090_OWNERSHIP_MATRIX.md",
  "docs/TASK090_OWNERSHIP_MATRIX.csv",
  "docs/TASK090_LAUNCH_EXECUTION_BOARD.md",
  "docs/TASK090_FOUNDER_NEXT_ACTIONS.md",
  "docs/TASK090_PROJECT_CLOSEOUT.md",
  "docs/TASK090_FINAL_ARTIFACT_INVENTORY.json"
];

const errors = [];
for (const rel of required) {
  if (!fs.existsSync(path.join(root, rel))) {
    errors.push(`Missing ${rel}`);
  }
}

const pkg = JSON.parse(
  fs.readFileSync(path.join(root, "package.json"), "utf8")
);
const inventory = JSON.parse(
  fs.readFileSync(
    path.join(root, "docs/TASK090_FINAL_ARTIFACT_INVENTORY.json"),
    "utf8"
  )
);
const ownership = fs.readFileSync(
  path.join(root, "src/release/ownershipMatrix.ts"),
  "utf8"
);
const board = fs.readFileSync(
  path.join(root, "src/release/launchExecutionBoard.ts"),
  "utf8"
);

if (pkg.version !== "1.0.0-handoff.1") {
  errors.push("Final handoff version mismatch");
}
if (inventory.architecturePlanningComplete !== true) {
  errors.push("Architecture planning completion missing");
}
if (inventory.productionImplementationComplete !== false) {
  errors.push("Production implementation must remain incomplete");
}
if (inventory.productionReady !== false) {
  errors.push("Production readiness must remain false");
}
if (inventory.remainingOwnershipBlockers !== 9) {
  errors.push("Ownership blocker count mismatch");
}
if ((ownership.match(/id: "OWN-/g) || []).length !== 10) {
  errors.push("Ownership matrix must contain 10 items");
}
if ((board.match(/id: "LE-/g) || []).length !== 12) {
  errors.push("Launch execution board must contain 12 actions");
}
if (inventory.inventoryCount < 50) {
  errors.push("Final artifact inventory is unexpectedly small");
}

const report = {
  passed: errors.length === 0,
  errorCount: errors.length,
  checkedFiles: required.length,
  version: pkg.version,
  ownershipItemCount: 10,
  launchActionCount: 12,
  remainingOwnershipBlockers:
    inventory.remainingOwnershipBlockers,
  inventoryCount: inventory.inventoryCount,
  architecturePlanningComplete:
    inventory.architecturePlanningComplete,
  productionReady:
    inventory.productionReady,
  externalBetaReady:
    inventory.externalBetaReady,
  errors,
  generatedAt: new Date().toISOString()
};

fs.writeFileSync(
  path.join(root, "docs/TASK090_HANDOFF_VALIDATION.json"),
  JSON.stringify(report, null, 2)
);

console.log(JSON.stringify(report, null, 2));
if (errors.length) process.exit(1);
