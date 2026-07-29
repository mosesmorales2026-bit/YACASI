const fs = require("fs");
const path = require("path");
const root = path.resolve(__dirname, "..");

const snapshot = {
  date: "2026-07-29",
  dau: 0,
  mau: 0,
  activatedLearners: 0,
  paidSubscribers: 0,
  freeToPaidConversionRate: 0,
  monthlyRecurringRevenue: 0,
  day7RetentionRate: 0,
  day30RetentionRate: 0,
  paidMonthlyChurnRate: 0,
  missionCompletionRate: 0,
  crashFreeSessionRate: 0,
  openSupportCases: 0,
  urgentSupportCases: 0,
  aiCostUsd: 0,
  speechCostUsd: 0,
  source:
    "Template only. Replace with validated production aggregates."
};

fs.writeFileSync(
  path.join(root, "docs/TASK081_KPI_SNAPSHOT_TEMPLATE.json"),
  JSON.stringify(snapshot, null, 2)
);

console.log(JSON.stringify(snapshot, null, 2));
