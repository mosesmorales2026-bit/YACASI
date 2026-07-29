const fs = require("fs");
const path = require("path");
const root = path.resolve(__dirname, "..");

const required = [
  "src/design/tokens.ts",
  "src/design/contrast.ts",
  "src/localization/translations.ts",
  "src/localization/i18n.ts",
  "src/domain/accessibility.ts",
  "src/services/accessibility/accessibilityRepository.ts",
  "src/providers/AccessibilityProvider.tsx",
  "src/components/ui/AccessibleText.tsx",
  "src/components/ui/AccessibleButton.tsx",
  "src/components/ui/AccessibleField.tsx",
  "app/settings/accessibility.tsx",
  "supabase/migrations/014_accessibility_preferences.sql"
];

const errors = [];

for (const rel of required) {
  if (!fs.existsSync(path.join(root, rel))) {
    errors.push(`Missing ${rel}`);
  }
}

const tokens = fs.readFileSync(
  path.join(root, "src/design/tokens.ts"),
  "utf8"
);
const button = fs.readFileSync(
  path.join(root, "src/components/ui/AccessibleButton.tsx"),
  "utf8"
);
const field = fs.readFileSync(
  path.join(root, "src/components/ui/AccessibleField.tsx"),
  "utf8"
);
const text = fs.readFileSync(
  path.join(root, "src/components/ui/AccessibleText.tsx"),
  "utf8"
);
const i18n = fs.readFileSync(
  path.join(root, "src/localization/i18n.ts"),
  "utf8"
);
const migration = fs.readFileSync(
  path.join(root, "supabase/migrations/014_accessibility_preferences.sql"),
  "utf8"
);

if (!tokens.includes("minimum: 44")) {
  errors.push("Minimum touch target is not 44 points");
}
if (!button.includes('accessibilityRole="button"')) {
  errors.push("Accessible button role missing");
}
if (!button.includes("accessibilityHint")) {
  errors.push("Accessible button hint missing");
}
if (!field.includes("accessibilityState")) {
  errors.push("Accessible field invalid state missing");
}
if (!text.includes("allowFontScaling")) {
  errors.push("Text scaling support missing");
}
if (!i18n.includes("translations.en")) {
  errors.push("English localization fallback missing");
}
if (!migration.includes("accessibility_preferences")) {
  errors.push("Accessibility preference table missing");
}

const report = {
  passed: errors.length === 0,
  errorCount: errors.length,
  checkedFiles: required.length,
  errors,
  generatedAt: new Date().toISOString()
};

fs.writeFileSync(
  path.join(root, "docs/TASK076_ACCESSIBILITY_VALIDATION.json"),
  JSON.stringify(report, null, 2)
);

console.log(JSON.stringify(report, null, 2));
if (errors.length) process.exit(1);
