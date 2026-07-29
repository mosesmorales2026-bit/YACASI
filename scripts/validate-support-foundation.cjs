const fs = require("fs");
const path = require("path");
const root = path.resolve(__dirname, "..");

const required = [
  "src/domain/support.ts",
  "src/services/support/diagnosticContext.ts",
  "src/services/support/supportRepository.ts",
  "src/services/support/supportOrchestrator.ts",
  "src/data/support/faq.ts",
  "src/hooks/useSupportCenter.ts",
  "app/support/index.tsx",
  "app/support/feedback.tsx",
  "app/settings/delete-account.tsx",
  "supabase/migrations/013_support_feedback_and_deletion.sql",
  "supabase/functions/process-account-deletion/index.ts"
];

const errors = [];

for (const rel of required) {
  if (!fs.existsSync(path.join(root, rel))) {
    errors.push(`Missing ${rel}`);
  }
}

const diagnostics = fs.readFileSync(
  path.join(root, "src/services/support/diagnosticContext.ts"),
  "utf8"
);
const support = fs.readFileSync(
  path.join(root, "src/services/support/supportRepository.ts"),
  "utf8"
);
const deletionScreen = fs.readFileSync(
  path.join(root, "app/settings/delete-account.tsx"),
  "utf8"
);
const migration = fs.readFileSync(
  path.join(root, "supabase/migrations/013_support_feedback_and_deletion.sql"),
  "utf8"
);
const deletionFunction = fs.readFileSync(
  path.join(root, "supabase/functions/process-account-deletion/index.ts"),
  "utf8"
);

if (!diagnostics.includes("sanitizeDiagnosticContext")) {
  errors.push("Diagnostic sanitization missing");
}
if (!support.includes("createSupportTicket")) {
  errors.push("Support ticket creation missing");
}
if (!support.includes("submitFeedback")) {
  errors.push("Feedback submission missing");
}
if (!support.includes("createAccountDeletionRequest")) {
  errors.push("Account deletion request creation missing");
}
if (!support.includes("cancelDeletionRequest")) {
  errors.push("Account deletion cancellation missing");
}
if (!deletionScreen.includes('toUpperCase() !== "DELETE"')) {
  errors.push("Explicit account deletion confirmation missing");
}
for (const table of [
  "support_tickets",
  "feedback_submissions",
  "account_deletion_requests",
]) {
  if (!migration.includes(table)) {
    errors.push(`Missing database table: ${table}`);
  }
}
if (!deletionFunction.includes("Delete the Supabase Auth user last")) {
  errors.push("Deletion execution safety contract missing");
}

const report = {
  passed: errors.length === 0,
  errorCount: errors.length,
  checkedFiles: required.length,
  errors,
  generatedAt: new Date().toISOString()
};

fs.writeFileSync(
  path.join(root, "docs/TASK075_SUPPORT_VALIDATION.json"),
  JSON.stringify(report, null, 2)
);

console.log(JSON.stringify(report, null, 2));
if (errors.length) process.exit(1);
