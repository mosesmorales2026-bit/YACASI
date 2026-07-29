# Task 079 — Production Integration Plan

## Outcome

This task converts the Task 078 blocker list into a concrete production plan.

## Decisions locked for controlled Alpha

- Supabase Pro
- Expo EAS Starter
- RevenueCat
- OpenAI gpt-5.4-mini for text conversations and corrections
- OpenAI gpt-transcribe for recorded speech
- Realtime audio deferred
- AI and speech invoked only through server functions
- Daily and monthly usage ledgers
- Plan-based limits and emergency kill switches

## Sequence

1. Create business-owned vendor and store accounts.
2. Provision preview and production environments.
3. Deploy server-side AI and transcription.
4. Configure Apple, Google, and RevenueCat subscriptions.
5. Publish legal pages and complete destructive deletion.
6. Configure push credentials and observability.
7. Execute signed-build QA.
8. Launch an invite-only external Alpha.

No phase should be skipped because later phases depend on the security,
ownership, deletion, and billing controls established earlier.
