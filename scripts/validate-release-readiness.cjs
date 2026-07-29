const fs = require("fs");
const path = require("path");
const root = path.resolve(__dirname, "..");

const required = [
  "src/domain/release.ts",
  "src/config/environment.ts",
  "src/services/release/crashReporter.ts",
  "src/services/release/releaseReadiness.ts",
  "src/components/release/AppErrorBoundary.tsx",
  "app/admin/release-readiness.tsx",
  "app.config.ts",
  "eas.json",
  ".env.example",
  "store/metadata/en-US.json",
  "store/metadata/es-US.json",
  "store/STORE_READINESS_CHECKLIST.md",
  "supabase/migrations/015_crash_reporting.sql"
];

const errors = [];

for (const rel of required) {
  if (!fs.existsSync(path.join(root, rel))) {
    errors.push(`Missing ${rel}`);
  }
}

const environment = fs.readFileSync(
  path.join(root, "src/config/environment.ts"),
  "utf8"
);
const crashReporter = fs.readFileSync(
  path.join(root, "src/services/release/crashReporter.ts"),
  "utf8"
);
const readiness = fs.readFileSync(
  path.join(root, "src/services/release/releaseReadiness.ts"),
  "utf8"
);
const appConfig = fs.readFileSync(
  path.join(root, "app.config.ts"),
  "utf8"
);
const eas = fs.readFileSync(
  path.join(root, "eas.json"),
  "utf8"
);
const checklist = fs.readFileSync(
  path.join(root, "store/STORE_READINESS_CHECKLIST.md"),
  "utf8"
);
const migration = fs.readFileSync(
  path.join(root, "supabase/migrations/015_crash_reporting.sql"),
  "utf8"
);

if (!environment.includes(
  "Production cannot use the deterministic speech provider"
)) {
  errors.push("Production speech-provider safety gate missing");
}
if (!environment.includes(
  "Production requires a RevenueCat public key"
)) {
  errors.push("Production subscription-key safety gate missing");
}
if (!crashReporter.includes("[REDACTED]")) {
  errors.push("Crash-report token redaction missing");
}
if (!crashReporter.includes("[EMAIL REDACTED]")) {
  errors.push("Crash-report email redaction missing");
}
if (!readiness.includes("failedRequiredGateCount")) {
  errors.push("Release blocking count missing");
}
if (!appConfig.includes("NSMicrophoneUsageDescription")) {
  errors.push("iOS microphone permission description missing");
}
if (!eas.includes('"production"')) {
  errors.push("Production EAS profile missing");
}
if (!checklist.includes("privacy nutrition labels")) {
  errors.push("Store privacy checklist missing");
}
if (!migration.includes("crash_reports")) {
  errors.push("Crash-report table missing");
}

for (const locale of ["en-US", "es-US"]) {
  const metadata = JSON.parse(
    fs.readFileSync(
      path.join(root, `store/metadata/${locale}.json`),
      "utf8"
    )
  );
  for (const key of [
    "name",
    "shortDescription",
    "fullDescription",
    "privacyPolicyUrl",
    "termsUrl",
    "supportUrl",
  ]) {
    if (!metadata[key]) {
      errors.push(`${locale} metadata missing ${key}`);
    }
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
  path.join(root, "docs/TASK077_RELEASE_VALIDATION.json"),
  JSON.stringify(report, null, 2)
);

console.log(JSON.stringify(report, null, 2));
if (errors.length) process.exit(1);
