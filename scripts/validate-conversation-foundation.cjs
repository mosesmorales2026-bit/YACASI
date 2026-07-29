const fs = require("fs");
const path = require("path");
const root = path.resolve(__dirname, "..");

const required = [
  "src/domain/conversation.ts",
  "src/services/conversation/aiConversationProvider.ts",
  "src/services/conversation/deterministicConversationProvider.ts",
  "src/services/conversation/conversationRepository.ts",
  "src/services/conversation/correctionRepository.ts",
  "src/services/conversation/memoryRepository.ts",
  "src/services/conversation/weaknessBridge.ts",
  "src/services/conversation/conversationOrchestrator.ts",
  "src/hooks/useAiConversation.ts",
  "app/conversation/index.tsx",
  "supabase/migrations/008_ai_conversations_memory.sql"
];

const errors = [];

for (const rel of required) {
  if (!fs.existsSync(path.join(root, rel))) {
    errors.push(`Missing ${rel}`);
  }
}

const orchestrator = fs.readFileSync(
  path.join(root, "src/services/conversation/conversationOrchestrator.ts"),
  "utf8"
);
const provider = fs.readFileSync(
  path.join(root, "src/services/conversation/deterministicConversationProvider.ts"),
  "utf8"
);
const memory = fs.readFileSync(
  path.join(root, "src/services/conversation/memoryRepository.ts"),
  "utf8"
);
const migration = fs.readFileSync(
  path.join(root, "supabase/migrations/008_ai_conversations_memory.sql"),
  "utf8"
);

if (!orchestrator.includes("requestAiConversationStart")) {
  errors.push("Subscription usage gate is not connected");
}
if (!orchestrator.includes("saveStructuredCorrections")) {
  errors.push("Structured correction persistence is not connected");
}
if (!orchestrator.includes("upsertConversationMemories")) {
  errors.push("Memory persistence is not connected");
}
if (!orchestrator.includes("recordConversationWeaknessSignals")) {
  errors.push("Weakness updates are not connected");
}
if (!provider.includes("generateTurn")) {
  errors.push("Conversation turn generation is missing");
}
if (!provider.includes("summarizeSession")) {
  errors.push("Conversation summarization is missing");
}
if (!memory.includes("markMemoriesUsed")) {
  errors.push("Memory usage tracking is missing");
}
for (const table of [
  "conversation_sessions",
  "conversation_messages",
  "conversation_corrections",
  "conversation_memories",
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
  path.join(root, "docs/TASK070_CONVERSATION_VALIDATION.json"),
  JSON.stringify(report, null, 2)
);

console.log(JSON.stringify(report, null, 2));

if (errors.length) process.exit(1);
