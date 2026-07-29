const fs = require("fs");
const path = require("path");
const root = path.resolve(__dirname, "..");

const required = [
  "src/domain/offline.ts",
  "src/services/offline/offlineStorageKeys.ts",
  "src/services/offline/missionCache.ts",
  "src/services/offline/missionDownloadService.ts",
  "src/services/offline/networkStatus.ts",
  "src/services/offline/syncQueue.ts",
  "src/services/offline/conflictResolver.ts",
  "src/services/offline/syncEngine.ts",
  "src/services/offline/offlineProgressAdapter.ts",
  "src/services/offline/offlineStatus.ts",
  "src/hooks/useOfflineManager.ts",
  "app/settings/offline.tsx",
  "supabase/migrations/011_offline_sync_tracking.sql"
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
const cache = fs.readFileSync(
  path.join(root, "src/services/offline/missionCache.ts"),
  "utf8"
);
const queue = fs.readFileSync(
  path.join(root, "src/services/offline/syncQueue.ts"),
  "utf8"
);
const engine = fs.readFileSync(
  path.join(root, "src/services/offline/syncEngine.ts"),
  "utf8"
);
const conflict = fs.readFileSync(
  path.join(root, "src/services/offline/conflictResolver.ts"),
  "utf8"
);
const migration = fs.readFileSync(
  path.join(root, "supabase/migrations/011_offline_sync_tracking.sql"),
  "utf8"
);

if (!packageJson.dependencies["@react-native-async-storage/async-storage"]) {
  errors.push("AsyncStorage dependency missing");
}
if (!packageJson.dependencies["expo-network"]) {
  errors.push("expo-network dependency missing");
}
if (!cache.includes("cacheMissionPackage")) {
  errors.push("Mission caching missing");
}
if (!queue.includes("enqueueSyncOperation")) {
  errors.push("Sync queue enqueue missing");
}
if (!engine.includes("backoffMinutes")) {
  errors.push("Retry backoff missing");
}
if (!engine.includes("resolveSyncConflict")) {
  errors.push("Conflict handling missing");
}
if (!conflict.includes("mergeMissionProgress")) {
  errors.push("Mission progress merge missing");
}
if (!migration.includes("sync_receipts")) {
  errors.push("Sync receipt table missing");
}

const report = {
  passed: errors.length === 0,
  errorCount: errors.length,
  checkedFiles: required.length,
  errors,
  generatedAt: new Date().toISOString()
};

fs.writeFileSync(
  path.join(root, "docs/TASK073_OFFLINE_VALIDATION.json"),
  JSON.stringify(report, null, 2)
);

console.log(JSON.stringify(report, null, 2));
if (errors.length) process.exit(1);
