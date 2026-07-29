# YACASI Alpha Launch Blocker Report

## Decision

**Not ready for external Alpha distribution.**

The software foundation and automated validation suite are coherent, but
several production and manual QA requirements remain unresolved.

## Open blockers

1. Production AI conversation provider is not connected.
2. Production transcription and pronunciation provider is not connected.
3. Apple and Google subscription products are not configured.
4. RevenueCat production entitlements and webhooks are not verified.
5. Account deletion remains a non-destructive deployment contract.
6. APNs and FCM credentials are not configured.
7. Privacy, terms, and support URLs are placeholders.
8. Production migrations and RLS are not deployment-verified.
9. VoiceOver and TalkBack testing has not been completed on physical devices.
10. End-to-end purchase, restore, expiration, and cancellation testing is pending.
11. Real-device microphone, notification, and offline-recovery testing is pending.
12. Store screenshots, privacy disclosures, and reviewer instructions are pending.

## What is ready

- 70-mission bilingual curriculum audit
- authentication and learner profile foundation
- progress, XP, streaks, and achievements
- subscriptions and entitlement contracts
- vocabulary and spaced repetition
- placement and adaptive starting path
- personalized daily practice
- AI conversation orchestration contract
- speech and pronunciation contract
- notifications and preferences
- offline caching and synchronization queue
- analytics and privacy controls
- support and account deletion request flows
- accessibility and localization foundations
- environment and release validation
- automated regression suite

## Release recommendation

Complete the production integrations first, then execute the 13 critical
journeys on signed iOS and Android preview builds. External Alpha distribution
should begin only after every required journey passes and all blocker or
critical issues are resolved or explicitly accepted by accountable owners.
