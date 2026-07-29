const fs = require("fs");
const path = require("path");
const root = path.resolve(__dirname, "..");

const required = [
  "src/data/vocabulary/masterDictionary.json",
  "src/services/vocabulary/extractionRules.ts",
  "src/services/vocabulary/dictionaryRepository.ts",
  "src/services/vocabulary/masteryRepository.ts",
  "src/services/vocabulary/reviewQueue.ts",
  "src/services/vocabulary/reviewSession.ts",
  "src/services/vocabulary/missionVocabulary.ts",
  "src/hooks/useVocabularyReview.ts",
  "app/(tabs)/dictionary.tsx",
  "app/(tabs)/review.tsx",
  "supabase/migrations/005_vocabulary_review_queue.sql",
  "scripts/build-vocabulary-index.cjs"
];

const errors = [];
for (const rel of required) {
  if (!fs.existsSync(path.join(root, rel))) errors.push(`Missing ${rel}`);
}

const dictionaryPath = path.join(root, "src/data/vocabulary/masterDictionary.json");
const dictionary = JSON.parse(fs.readFileSync(dictionaryPath, "utf8"));
const ids = new Set();
for (const entry of dictionary) {
  if (!entry.id || !entry.term || !entry.translation || !entry.language) {
    errors.push(`Invalid dictionary entry: ${JSON.stringify(entry)}`);
    continue;
  }
  if (ids.has(entry.id)) errors.push(`Duplicate vocabulary ID: ${entry.id}`);
  ids.add(entry.id);
  if (!Array.isArray(entry.missionIds)) errors.push(`missionIds missing for ${entry.id}`);
  if (!Array.isArray(entry.tags)) errors.push(`tags missing for ${entry.id}`);
}

const queue = fs.readFileSync(path.join(root, "src/services/vocabulary/reviewQueue.ts"), "utf8");
const review = fs.readFileSync(path.join(root, "src/services/vocabulary/reviewSession.ts"), "utf8");
const migration = fs.readFileSync(path.join(root, "supabase/migrations/005_vocabulary_review_queue.sql"), "utf8");

if (dictionary.length < 40) errors.push("Master dictionary is too small for Alpha");
if (!queue.includes("priority")) errors.push("Review queue priority is missing");
if (!review.includes("scheduleNextReview")) errors.push("Spaced repetition scheduling is not connected");
if (!migration.includes("interval_days")) errors.push("Spaced repetition database fields are missing");
if (!migration.includes("vocabulary_exposures")) errors.push("Vocabulary exposure tracking is missing");

const report = {
  passed: errors.length === 0,
  errorCount: errors.length,
  checkedFiles: required.length,
  dictionaryEntries: dictionary.length,
  errors,
  generatedAt: new Date().toISOString()
};

fs.writeFileSync(
  path.join(root, "docs/TASK067_VOCABULARY_VALIDATION.json"),
  JSON.stringify(report, null, 2)
);
console.log(JSON.stringify(report, null, 2));
if (errors.length) process.exit(1);
