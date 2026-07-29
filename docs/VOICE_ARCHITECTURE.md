# YACASI Voice Architecture — Task 013

## Alpha flow
Microphone → foreground recording → secure backend transcription → editable transcript → Send → existing Sofia conversation flow.

The Alpha deliberately uses **review before send** so a bad speech transcript is not silently treated as the learner's language ability.

## Mobile
- Expo SDK 55 `expo-audio`
- foreground recording only
- microphone permission requested at use time
- typing always remains available

## Backend
`yacasi-transcribe` receives audio and calls the configured speech-to-text provider server-side.
Default sample model: `gpt-4o-mini-transcribe`.
Provider secrets never go inside the mobile app.

## Future
Streaming transcripts, confidence-aware recovery, pronunciation scoring, silence detection, interruption handling, and realtime speech.
