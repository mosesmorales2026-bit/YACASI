# Task 079 — Production Vendor Decisions

## Recommended launch stack

| Capability | Decision |
|---|---|
| Database, Auth, Storage, Edge Functions | Supabase Pro |
| Build, submission, OTA updates | Expo EAS Starter |
| Subscriptions and entitlements | RevenueCat |
| AI conversations and corrections | OpenAI gpt-5.4-mini |
| Recorded transcription | OpenAI gpt-transcribe |
| Realtime voice | Defer until post-launch evidence |
| Initial crash reporting | Expo Observe plus YACASI crash table |

## Independent judgment

The app should **not** launch with unlimited realtime voice. It is attractive
as a demo feature, but it adds cost and operational complexity before YACASI
has proven retention or paid conversion. Launch with text conversation plus
short recorded pronunciation exercises. Restrict both by plan and meter all
usage server-side.

The Expo $199 Production plan is also unnecessary for the first controlled
Alpha. Start at $19 per month and upgrade only when build volume, update MAUs,
team access, or support requirements justify it.

Supabase Free should not be used for production because inactive projects can
pause and production needs dependable backups and support. Pro is the correct
minimum.

RevenueCat is worth using even though direct store integrations can avoid its
fee. The early-stage engineering and reliability savings are more valuable
than optimizing a fee that remains $0 below the current revenue threshold.
