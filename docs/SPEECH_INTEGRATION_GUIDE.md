# Speech Integration Guide

Apply:

`supabase/migrations/009_speech_and_pronunciation.sql`

Start recording:

```ts
const result = await beginSpeechPractice({
  learnerId,
  language: "en",
  missionId: "056",
});
```

Stop, transcribe, and score:

```ts
const completed = await completeSpeechPractice({
  learnerId,
  sessionId: result.session.id,
  activeRecording: result.activeRecording,
  language: "en",
  referenceText: "I need to renew my license.",
});
```

For spoken AI conversation turns, use:

```ts
await sendRecordedConversationTurn({
  learnerId,
  speechSessionId,
  conversationSessionId,
  activeRecording,
  targetLanguage: "en",
  nativeLanguage: "es",
});
```

Replace `deterministicSpeechProvider` with a production implementation of
`SpeechProvider` before public release.
