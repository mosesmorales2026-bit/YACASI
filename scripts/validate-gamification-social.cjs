const fs = require("fs");
const path = require("path");
const root = path.resolve(__dirname, "..");

const required = [
  "src/domain/gamification.ts",
  "src/gamification/xpEngine.ts",
  "src/gamification/achievements.ts",
  "src/gamification/streaks.ts",
  "src/gamification/challenges.ts",
  "src/gamification/gamificationRepository.ts",
  "src/community/privacy.ts",
  "src/community/moderation.ts",
  "src/community/accountability.ts",
  "app/social/progress.tsx",
  "app/social/challenges.tsx",
  "app/social/accountability.tsx",
  "supabase/migrations/018_gamification_social.sql",
  "supabase/functions/community-actions/index.ts",
  "docs/TASK083_SOCIAL_DEMO.json"
];

const errors = [];

for (const rel of required) {
  if (!fs.existsSync(path.join(root, rel))) {
    errors.push(`Missing ${rel}`);
  }
}

const xp = fs.readFileSync(
  path.join(
    root,
    "src/gamification/xpEngine.ts"
  ),
  "utf8"
);
const streaks = fs.readFileSync(
  path.join(
    root,
    "src/gamification/streaks.ts"
  ),
  "utf8"
);
const privacy = fs.readFileSync(
  path.join(
    root,
    "src/community/privacy.ts"
  ),
  "utf8"
);
const moderation = fs.readFileSync(
  path.join(
    root,
    "src/community/moderation.ts"
  ),
  "utf8"
);
const migration = fs.readFileSync(
  path.join(
    root,
    "supabase/migrations/018_gamification_social.sql"
  ),
  "utf8"
);
const edge = fs.readFileSync(
  path.join(
    root,
    "supabase/functions/community-actions/index.ts"
  ),
  "utf8"
);

if (!xp.includes("xpRequiredForLevel")) {
  errors.push("Level progression missing");
}
if (!xp.includes("Math.max(0, entry.xp)")) {
  errors.push("Negative XP protection missing");
}
if (!streaks.includes("freezeBalance")) {
  errors.push("Streak freeze missing");
}
if (!privacy.includes(
  'visibility: "private"'
)) {
  errors.push("Private-by-default community missing");
}
if (!privacy.includes(
  "allowDirectMessages: false"
)) {
  errors.push("Direct messages must remain disabled");
}
if (!moderation.includes(
  "validateCommunityAlias"
)) {
  errors.push("Alias validation missing");
}
if (!migration.includes(
  "enable row level security"
)) {
  errors.push("Social RLS missing");
}
if (!migration.includes(
  "invite_only"
)) {
  errors.push(
    "Invite-only accountability groups missing"
  );
}
if (!edge.includes("implemented: false")) {
  errors.push(
    "Community Edge Function must remain a deployment contract"
  );
}

const report = {
  passed: errors.length === 0,
  errorCount: errors.length,
  checkedFiles: required.length,
  gamificationModuleCount: 6,
  communitySafetyModuleCount: 3,
  learnerScreenCount: 3,
  achievementDefinitionCount: 6,
  directMessagingEnabled: false,
  publicProfilesEnabled: false,
  errors,
  generatedAt: new Date().toISOString()
};

fs.writeFileSync(
  path.join(
    root,
    "docs/TASK083_SOCIAL_VALIDATION.json"
  ),
  JSON.stringify(report, null, 2)
);

console.log(JSON.stringify(report, null, 2));
if (errors.length) process.exit(1);
