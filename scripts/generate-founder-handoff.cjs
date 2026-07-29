const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const root = path.resolve(__dirname, "..");

const inventory = [];
const trackedRoots = [
  "docs",
  "src",
  "app",
  "store",
  "supabase",
  "scripts",
  "load-tests"
];

function walk(dir) {
  if (!fs.existsSync(dir)) return;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else {
      const rel = path.relative(root, full).replaceAll("\\\\", "/");
      const bytes = fs.readFileSync(full);
      inventory.push({
        path: rel,
        bytes: bytes.length,
        sha256: crypto.createHash("sha256").update(bytes).digest("hex")
      });
    }
  }
}

for (const tracked of trackedRoots) {
  walk(path.join(root, tracked));
}

inventory.sort((a, b) => a.path.localeCompare(b.path));

const report = {
  generatedAt: new Date().toISOString(),
  version: "1.0.0-handoff.1",
  architecturePlanningComplete: true,
  productionImplementationComplete: false,
  externalBetaReady: false,
  productionReady: false,
  remainingOwnershipBlockers: 9,
  nextPhase:
    "Execute production infrastructure, integrations, signed builds, QA, privacy, store submission, and live operations.",
  inventoryCount: inventory.length,
  inventory
};

fs.writeFileSync(
  path.join(root, "docs/TASK090_FINAL_ARTIFACT_INVENTORY.json"),
  JSON.stringify(report, null, 2)
);

console.log(JSON.stringify({
  version: report.version,
  inventoryCount: report.inventoryCount,
  productionReady: report.productionReady,
  remainingOwnershipBlockers: report.remainingOwnershipBlockers
}, null, 2));
