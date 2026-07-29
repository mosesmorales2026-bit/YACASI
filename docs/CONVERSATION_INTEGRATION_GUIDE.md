# AI Conversation Integration Guide

Apply:

`supabase/migrations/008_ai_conversations_memory.sql`

Start a conversation:

```ts
const session = await startAiConversation({
  learnerId,
  targetLanguage: "en",
  missionId: "056",
});
```

Process a turn:

```ts
const result = await processConversationTurn({
  learnerId,
  sessionId: session.id,
  learnerText: "I need renew my license.",
  targetLanguage: "en",
  nativeLanguage: "es",
});
```

Complete the session:

```ts
const summary = await finishAiConversation({
  learnerId,
  sessionId: session.id,
});
```

The production AI implementation must conform to `AiConversationProvider` and
return assistant text, structured corrections, memory updates, and weakness signals.
