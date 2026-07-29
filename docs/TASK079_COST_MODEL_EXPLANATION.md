# YACASI Production Cost Model

## Base operating assumptions

- 5% paid conversion
- $9.99 monthly subscription
- 8 AI text-conversation sessions per active learner per month
- 6,000 input and 2,000 output tokens per conversation
- 10 recorded speech minutes per active learner per month
- Supabase Pro
- Expo Starter
- Apple Developer membership amortized monthly

## Estimated monthly platform and usage costs

| Monthly active learners | Fixed | AI text | Transcription | RevenueCat | Estimated total | Cost per active learner |
|---:|---:|---:|---:|---:|---:|---:|
| 100 | $52.25 | $10.80 | $4.50 | $0.00 | $67.55 | $0.6755 |
| 1,000 | $52.25 | $108.00 | $45.00 | $0.00 | $205.25 | $0.2053 |
| 10,000 | $52.25 | $1,080.00 | $450.00 | $49.95 | $1,632.20 | $0.1632 |

These are planning estimates, not vendor quotes. They exclude labor, legal,
marketing, store commissions, taxes, overages, support labor, and any Google
Play registration cost that must be verified during account setup.

## Most important cost decision

The model assumes recorded speech, not full realtime audio. Realtime audio
should be premium-only and experimentally capped if introduced. Conversation
history should be summarized rather than repeatedly sending the full history.
