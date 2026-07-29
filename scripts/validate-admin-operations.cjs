const fs = require("fs");
const path = require("path");
const root = path.resolve(__dirname, "..");

const required = [
  "src/domain/admin.ts",
  "src/admin/permissions.ts",
  "src/admin/adminRepository.ts",
  "src/admin/audit.ts",
  "src/admin/kpiDefinitions.ts",
  "src/admin/supportWorkflow.ts",
  "app/admin/index.tsx",
  "app/admin/learners.tsx",
  "app/admin/support.tsx",
  "app/admin/kpis.tsx",
  "supabase/migrations/016_admin_operations.sql",
  "supabase/functions/admin-operations/index.ts",
  "docs/TASK081_KPI_SNAPSHOT_TEMPLATE.json"
];

const errors = [];

for (const rel of required) {
  if (!fs.existsSync(path.join(root, rel))) {
    errors.push(`Missing ${rel}`);
  }
}

const permissions = fs.readFileSync(
  path.join(root, "src/admin/permissions.ts"),
  "utf8"
);
const repository = fs.readFileSync(
  path.join(root, "src/admin/adminRepository.ts"),
  "utf8"
);
const migration = fs.readFileSync(
  path.join(root, "supabase/migrations/016_admin_operations.sql"),
  "utf8"
);
const kpiScreen = fs.readFileSync(
  path.join(root, "app/admin/kpis.tsx"),
  "utf8"
);
const edge = fs.readFileSync(
  path.join(root, "supabase/functions/admin-operations/index.ts"),
  "utf8"
);

for (const role of [
  "support_agent",
  "operations_manager",
  "analyst",
  "super_admin",
]) {
  if (!permissions.includes(role)) {
    errors.push(`Missing admin role: ${role}`);
  }
}

if (!permissions.includes("manage_admins")) {
  errors.push("Admin management permission missing");
}
if (!repository.includes("admin_search_learners")) {
  errors.push("Server-side learner search RPC missing");
}
if (!repository.includes("admin_update_support_case")) {
  errors.push("Server-side support update RPC missing");
}
if (!migration.includes("admin_audit_events")) {
  errors.push("Admin audit table missing");
}
if (!migration.includes("current_admin_role")) {
  errors.push("Admin role function missing");
}
if (!migration.includes("enable row level security")) {
  errors.push("Admin RLS missing");
}
if (!kpiScreen.includes('"en-US"')) {
  errors.push("US currency formatting missing");
}
if (!edge.includes("implemented: false")) {
  errors.push(
    "Admin Edge Function must remain a non-privileged deployment contract"
  );
}

const report = {
  passed: errors.length === 0,
  errorCount: errors.length,
  checkedFiles: required.length,
  adminRoleCount: 4,
  adminScreenCount: 4,
  errors,
  generatedAt: new Date().toISOString()
};

fs.writeFileSync(
  path.join(root, "docs/TASK081_ADMIN_VALIDATION.json"),
  JSON.stringify(report, null, 2)
);

console.log(JSON.stringify(report, null, 2));
if (errors.length) process.exit(1);
