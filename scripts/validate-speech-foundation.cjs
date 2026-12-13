const fs = require("fs");
const path = require("path");
const root = path.resolve(__dirname, "..");

const required = [
  "src/domain/speech.ts",
  "src/services/speech/audioRecorder.ts",
  "src/services/speech/speechProvider.ts",
  "src/services/speech/deterministicSpeechProvider.ts",
  "src/services/speech/speechRepository.ts",
  "src/services/speech/speechOrchestrator.ts",
  "src/services/speech/conversationSpeechAdapter.ts",
  "src/hooks/useSpeechPractice.ts",
  "app/pronunciation/index.tsx",
  "supabase/migrations/009_speech_and_pronunciation.sql"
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
const orchestrator = fs.readFileSync(
  path.join(root, "src/services/speech/speechOrchestrator.ts"),
  "utf8"
);
const provider = fs.readFileSync(
  path.join(root, "src/services/speech/deterministicSpeechProvider.ts"),
  "utf8"
);
const migration = fs.readFileSync(
  path.join(root, "supabase/migrations/009_speech_and_pronunciation.sql"),
  "utf8"
);
const adapter = fs.readFileSync(
  path.join(root, "src/services/speech/conversationSpeechAdapter.ts"),
  "utf8"
);

if (!packageJson.dependencies["expo-audio"]) {
  errors.push("expo-audio dependency missing");
}
if (!orchestrator.includes("startRecording")) {
  errors.push("Recording start is not connected");
}
if (!orchestrator.includes("transcribe")) {
  errors.push("Transcription is not connected");
}
if (!orchestrator.includes("assessPronunciation")) {
  errors.push("Pronunciation scoring is not connected");
}
if (!orchestrator.includes("recordConversationWeaknessSignals")) {
  errors.push("Pronunciation weakness updates are not connected");
}
for (const metric of [
  "accuracy",
  "fluency",
  "completeness",
  "prosody",
  "pace",
]) {
  if (!provider.includes(`name: "${metric}"`)) {
    errors.push(`Missing pronunciation metric: ${metric}`);
  }
}
if (!adapter.includes("processConversationTurn")) {
  errors.push("Recorded speech is not connected to AI conversations");
}
for (const table of [
  "speech_sessions",
  "pronunciation_assessments",
]) {
  if (!migration.includes(table)) {
    errors.push(`Missing database table: ${table}`);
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
  path.join(root, "docs/TASK071_SPEECH_VALIDATION.json"),
  JSON.stringify(report, null, 2)
);

console.log(JSON.stringify(report, null, 2));
if (errors.length) process.exit(1);
