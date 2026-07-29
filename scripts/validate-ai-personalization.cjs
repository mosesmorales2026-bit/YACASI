const fs = require("fs");
const path = require("path");
const root = path.resolve(__dirname, "..");

const required = [
  "src/domain/personalization.ts",
  "src/personalization/memoryPolicy.ts",
  "src/personalization/weaknessEngine.ts",
  "src/personalization/reviewScheduler.ts",
  "src/personalization/adaptivePlanner.ts",
  "src/personalization/conversationMemory.ts",
  "src/personalization/promptOrchestrator.ts",
  "src/personalization/coachingProfiles.ts",
  "src/personalization/memoryControls.ts",
  "src/personalization/personalizationRepository.ts",
  "app/personalization/memory.tsx",
  "app/personalization/daily-plan.tsx",
  "supabase/migrations/017_ai_personalization.sql",
  "supabase/functions/personalized-plan/index.ts",
  "docs/TASK082_PERSONALIZATION_DEMO.json"
];

const errors = [];

for (const rel of required) {
  if (!fs.existsSync(path.join(root, rel))) {
    errors.push(`Missing ${rel}`);
  }
}

const policy = fs.readFileSync(
  path.join(
    root,
    "src/personalization/memoryPolicy.ts"
  ),
  "utf8"
);
const planner = fs.readFileSync(
  path.join(
    root,
    "src/personalization/adaptivePlanner.ts"
  ),
  "utf8"
);
const prompt = fs.readFileSync(
  path.join(
    root,
    "src/personalization/promptOrchestrator.ts"
  ),
  "utf8"
);
const controls = fs.readFileSync(
  path.join(
    root,
    "src/personalization/memoryControls.ts"
  ),
  "utf8"
);
const migration = fs.readFileSync(
  path.join(
    root,
    "supabase/migrations/017_ai_personalization.sql"
  ),
  "utf8"
);
const edge = fs.readFileSync(
  path.join(
    root,
    "supabase/functions/personalized-plan/index.ts"
  ),
  "utf8"
);

if (!policy.includes('return "restricted"')) {
  errors.push(
    "Restricted-memory classification missing"
  );
}
if (!policy.includes(
  'memory.sensitivity === "restricted"'
)) {
  errors.push(
    "Restricted-memory persistence block missing"
  );
}
if (!planner.includes(
  "preferredSessionMinutes"
)) {
  errors.push(
    "Session-length personalization missing"
  );
}
if (!planner.includes(
  "identifyWeaknesses"
)) {
  errors.push(
    "Weakness-driven planning missing"
  );
}
if (!prompt.includes(
  "Do not infer sensitive traits."
)) {
  errors.push(
    "Sensitive-trait prompt safeguard missing"
  );
}
if (!controls.includes(
  "createMemoryExport"
)) {
  errors.push("Memory export missing");
}
if (!controls.includes(
  "memoryEnabled"
)) {
  errors.push("Memory disable control missing");
}
if (!migration.includes(
  "learner_memories"
)) {
  errors.push("Learner memory table missing");
}
if (!migration.includes(
  "enable row level security"
)) {
  errors.push("Personalization RLS missing");
}
if (!edge.includes("implemented: false")) {
  errors.push(
    "Personalized Edge Function must remain a deployment contract"
  );
}

const report = {
  passed: errors.length === 0,
  errorCount: errors.length,
  checkedFiles: required.length,
  personalizationModuleCount: 10,
  learnerScreenCount: 2,
  memoryCategories: 7,
  skillDimensions: 7,
  errors,
  generatedAt: new Date().toISOString()
};

fs.writeFileSync(
  path.join(
    root,
    "docs/TASK082_PERSONALIZATION_VALIDATION.json"
  ),
  JSON.stringify(report, null, 2)
);

console.log(JSON.stringify(report, null, 2));
if (errors.length) process.exit(1);
