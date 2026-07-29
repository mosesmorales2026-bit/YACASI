const fs = require("fs");
const path = require("path");
const root = path.resolve(__dirname, "..");

const required = [
  "src/domain/progress.ts",
  "src/services/progress/streakEngine.ts",
  "src/services/progress/progressRepository.ts",
  "src/services/progress/learnerStatsRepository.ts",
  "src/services/progress/completeMission.ts",
  "src/services/achievements/achievementRepository.ts",
  "src/services/dashboard/dashboardRepository.ts",
  "src/hooks/useDashboard.ts",
  "app/(tabs)/index.tsx",
  "supabase/migrations/003_progress_streaks_dashboard.sql"
];

const errors = [];
for (const rel of required) {
  if (!fs.existsSync(path.join(root, rel))) errors.push(`Missing ${rel}`);
}

const completeMission = fs.readFileSync(path.join(root, "src/services/progress/completeMission.ts"), "utf8");
const dashboard = fs.readFileSync(path.join(root, "src/services/dashboard/dashboardRepository.ts"), "utf8");
const streak = fs.readFileSync(path.join(root, "src/services/progress/streakEngine.ts"), "utf8");
const migration = fs.readFileSync(path.join(root, "supabase/migrations/003_progress_streaks_dashboard.sql"), "utf8");

if (!completeMission.includes("recordMissionCompletion")) errors.push("Mission completion does not persist progress");
if (!completeMission.includes("unlockAchievements")) errors.push("Mission completion does not unlock achievements");
if (!completeMission.includes("saveLearnerStreak")) errors.push("Mission completion does not persist streaks");
if (!dashboard.includes("completionPercent")) errors.push("Dashboard does not calculate completion percent");
if (!dashboard.includes("recentAchievements")) errors.push("Dashboard does not include achievements");
if (!streak.includes("gap == 1")) errors.push("Streak continuation rule missing");
if (!migration.includes("learner_stats")) errors.push("Learner stats migration missing");
if (!migration.includes("sync_profile_totals")) errors.push("Profile total sync trigger missing");

const report = {
  passed: errors.length === 0,
  errorCount: errors.length,
  checkedFiles: required.length,
  errors,
  generatedAt: new Date().toISOString()
};

fs.writeFileSync(
  path.join(root, "docs/TASK065_PROGRESS_VALIDATION.json"),
  JSON.stringify(report, null, 2)
);
console.log(JSON.stringify(report, null, 2));
if (errors.length) process.exit(1);
