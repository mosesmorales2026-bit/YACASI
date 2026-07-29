const fs = require("fs");
const path = require("path");
const root = path.resolve(__dirname, "..");

const required = [
  ".env.example",
  "src/config/env.ts",
  "src/services/supabase/client.ts",
  "src/services/auth/supabaseAuthProvider.ts",
  "src/providers/AuthProvider.tsx",
  "src/providers/AppProviders.tsx",
  "src/services/profile/profileRepository.ts",
  "src/services/profile/types.ts",
  "src/services/onboarding/onboardingDraft.ts",
  "src/services/onboarding/completeOnboarding.ts",
  "src/services/navigation/authRedirect.ts",
  "app/auth/sign-in.tsx",
  "app/auth/sign-up.tsx",
  "supabase/migrations/002_auth_profile_trigger.sql"
];

const errors = [];
for (const rel of required) {
  if (!fs.existsSync(path.join(root, rel))) errors.push(`Missing ${rel}`);
}

const auth = fs.readFileSync(path.join(root, "src/services/auth/supabaseAuthProvider.ts"), "utf8");
const profile = fs.readFileSync(path.join(root, "src/services/profile/profileRepository.ts"), "utf8");
const provider = fs.readFileSync(path.join(root, "src/providers/AuthProvider.tsx"), "utf8");
const packageJson = JSON.parse(fs.readFileSync(path.join(root, "package.json"), "utf8"));

if (!auth.includes("signUp") || !auth.includes("signIn") || !auth.includes("signOut")) {
  errors.push("Auth provider is incomplete");
}
if (!profile.includes("upsertLearnerProfile") || !profile.includes("updateLearnerProfile")) {
  errors.push("Profile repository is incomplete");
}
if (!provider.includes("onAuthStateChange")) errors.push("AuthProvider does not subscribe to auth changes");
if (!packageJson.dependencies["@supabase/supabase-js"]) errors.push("Supabase dependency missing");
if (!packageJson.dependencies["@react-native-async-storage/async-storage"]) errors.push("AsyncStorage dependency missing");

const report = {
  passed: errors.length === 0,
  errorCount: errors.length,
  errors,
  checkedFiles: required.length,
  generatedAt: new Date().toISOString()
};

fs.writeFileSync(path.join(root, "docs/TASK064_AUTH_VALIDATION.json"), JSON.stringify(report, null, 2));
console.log(JSON.stringify(report, null, 2));
if (errors.length) process.exit(1);
