const fs = require("fs");
const path = require("path");
const root = path.resolve(__dirname, "..");

const required = [
  "src/domain/notifications.ts",
  "src/services/notifications/notificationCopy.ts",
  "src/services/notifications/schedulingRules.ts",
  "src/services/notifications/localNotificationService.ts",
  "src/services/notifications/notificationPreferencesRepository.ts",
  "src/services/notifications/notificationOrchestrator.ts",
  "src/services/notifications/bootstrapNotifications.ts",
  "src/hooks/useNotificationPreferences.ts",
  "app/settings/notifications.tsx",
  "supabase/migrations/010_notification_preferences.sql"
];

const errors = [];

for (const rel of required) {
  if (!fs.existsSync(path.join(root, rel))) {
    errors.push(`Missing ${rel}`);
  }
}

const packageJson = JSON.parse(
  fs.readFileSync(path.join(root, "package.json"), "utf8")
);
const rules = fs.readFileSync(
  path.join(root, "src/services/notifications/schedulingRules.ts"),
  "utf8"
);
const service = fs.readFileSync(
  path.join(root, "src/services/notifications/localNotificationService.ts"),
  "utf8"
);
const orchestrator = fs.readFileSync(
  path.join(root, "src/services/notifications/notificationOrchestrator.ts"),
  "utf8"
);
const migration = fs.readFileSync(
  path.join(root, "supabase/migrations/010_notification_preferences.sql"),
  "utf8"
);

if (!packageJson.dependencies["expo-notifications"]) {
  errors.push("expo-notifications dependency missing");
}
if (!rules.includes("quiet_hours")) {
  errors.push("Quiet-hours handling missing");
}
if (!rules.includes("already_practiced")) {
  errors.push("Already-practiced suppression missing");
}
if (!rules.includes("no_streak_risk")) {
  errors.push("Streak-risk suppression missing");
}
if (!service.includes("requestPermissionsAsync")) {
  errors.push("Notification permission flow missing");
}
if (!service.includes("scheduleNotificationAsync")) {
  errors.push("Local notification scheduling missing");
}
if (!orchestrator.includes("getDashboardSummary")) {
  errors.push("Streak/dashboard integration missing");
}
if (!orchestrator.includes("listVocabularyMastery")) {
  errors.push("Review-due integration missing");
}
for (const table of [
  "notification_preferences",
  "notification_delivery_log",
]) {
  if (!migration.includes(table)) {
    errors.push(`Missing database table: ${table}`);
  }
}

const report = {
  passed: errors.length === 0,
  errorCount: errors.length,
  checkedFiles: required.length,
  errors,
  generatedAt: new Date().toISOString()
};

fs.writeFileSync(
  path.join(root, "docs/TASK072_NOTIFICATION_VALIDATION.json"),
  JSON.stringify(report, null, 2)
);

console.log(JSON.stringify(report, null, 2));
if (errors.length) process.exit(1);
