const fs = require("fs");
const path = require("path");
const root = path.resolve(__dirname, "..");

const envExample = fs.readFileSync(
  path.join(root, ".env.example"),
  "utf8"
);

const required = [
  "EXPO_PUBLIC_APP_ENV",
  "EXPO_PUBLIC_SUPABASE_URL",
  "EXPO_PUBLIC_SUPABASE_ANON_KEY",
  "EXPO_PUBLIC_REVENUECAT_KEY",
  "EXPO_PUBLIC_SPEECH_PROVIDER",
  "EXPO_PUBLIC_ANALYTICS_ENABLED",
  "EXPO_PUBLIC_CRASH_REPORTING_ENABLED",
  "EXPO_PUBLIC_ACCOUNT_DELETION_ENABLED"
];

const errors = [];

for (const key of required) {
  if (!envExample.includes(`${key}=`)) {
    errors.push(`Missing environment example key: ${key}`);
  }
}

if (envExample.includes("service_role")) {
  errors.push("Service role key must never appear in client environment files.");
}

const report = {
  passed: errors.length === 0,
  errorCount: errors.length,
  requiredKeyCount: required.length,
  errors,
  generatedAt: new Date().toISOString()
};

fs.writeFileSync(
  path.join(root, "docs/TASK077_ENVIRONMENT_VALIDATION.json"),
  JSON.stringify(report, null, 2)
);

console.log(JSON.stringify(report, null, 2));
if (errors.length) process.exit(1);
