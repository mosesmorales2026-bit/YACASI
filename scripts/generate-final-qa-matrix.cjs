const fs = require("fs");
const path = require("path");
const root = path.resolve(__dirname, "..");

const entries = [
  ["QA-001", "Authentication", "blocked", "critical"],
  ["QA-002", "Onboarding", "passed", "critical"],
  ["QA-003", "Curriculum", "passed", "critical"],
  ["QA-004", "Progress", "blocked", "critical"],
  ["QA-005", "Offline", "not_run", "critical"],
  ["QA-006", "AI Tutor", "blocked", "critical"],
  ["QA-007", "Speech", "blocked", "critical"],
  ["QA-008", "Subscriptions", "blocked", "critical"],
  ["QA-009", "Accessibility", "not_run", "critical"],
  ["QA-010", "Privacy", "blocked", "critical"],
  ["QA-011", "Performance", "not_run", "high"],
  ["QA-012", "Load", "not_run", "critical"],
  ["QA-013", "Community", "passed", "high"],
  ["QA-014", "Admin", "blocked", "high"],
  ["QA-015", "Store Build", "not_run", "critical"]
].map(([id, area, status, priority]) => ({
  id,
  area,
  status,
  priority
}));

const summary = {
  generatedAt: new Date().toISOString(),
  total: entries.length,
  passed: entries.filter((item) => item.status === "passed").length,
  blocked: entries.filter((item) => item.status === "blocked").length,
  notRun: entries.filter((item) => item.status === "not_run").length,
  failed: entries.filter((item) => item.status === "failed").length,
  criticalOpen: entries.filter(
    (item) =>
      item.priority === "critical" &&
      item.status !== "passed"
  ).length,
  externalBetaReady: false,
  entries
};

fs.writeFileSync(
  path.join(root, "docs/TASK085_FINAL_QA_MATRIX.json"),
  JSON.stringify(summary, null, 2)
);

const csv = [
  "id,area,status,priority",
  ...entries.map((item) =>
    [item.id, item.area, item.status, item.priority]
      .map((value) => `"${String(value).replaceAll('"', '""')}"`)
      .join(",")
  )
].join("\n");

fs.writeFileSync(
  path.join(root, "docs/TASK085_FINAL_QA_MATRIX.csv"),
  csv + "\n"
);

console.log(JSON.stringify(summary, null, 2));
