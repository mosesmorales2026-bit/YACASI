# Subscription Integration Guide

Before starting a mission:

```ts
const decision = await requestMissionStart(learnerId);

if (!decision.allowed) {
  router.push({
    pathname: "/paywall",
    params: { reason: decision.reason },
  });
  return;
}
```

Before opening a premium feature:

```ts
const decision = await requireEntitlement(
  learnerId,
  "pronunciationCoach"
);
```

Apply migration:

`supabase/migrations/004_subscriptions_and_usage.sql`

Replace `mockBillingProvider` before public release. Do not process or store
payment card information directly in the mobile application.
