# YACASI Voice Output — Task 014

## Alpha strategy
Sofia uses device text-to-speech through `expo-speech`.

This gives YACASI usable spoken output without paying for TTS during early development.

## Flow
Sofia text reply
→ YACASI Voice Router
→ deviceTtsProvider
→ operating-system Spanish voice
→ learner hears Sofia

## Features
- Sofia automatically speaks her opening line.
- New Sofia replies can speak automatically.
- Repeat replays the latest Sofia reply.
- Slow replays it at a reduced rate.
- Learner can turn automatic Sofia voice off.
- Tapping the microphone stops Sofia before recording to avoid overlap.

## Voice selection
The device adapter looks for `es-MX` first, then another available Spanish voice.

This is an Alpha default, not a final decision about Sofia's regional accent.

## Architecture
Conversation screens call:
- `speakCharacter()`
- `stopCharacterVoice()`

They do not import a specific cloud voice provider.

Later we can add adapters for premium voices, streaming TTS, or realtime speech without changing the core conversation UI.

## Cost
On-device TTS has no per-utterance provider charge.

## Known limitation
Expo documents that on iOS physical devices, `expo-speech` may not produce sound while the device is in silent mode.
