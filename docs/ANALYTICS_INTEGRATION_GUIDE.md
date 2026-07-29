# Analytics Integration Guide

Apply:

`supabase/migrations/012_analytics_and_product_health.sql`

Track an event:

```ts
await trackAnalyticsEvent({
  identity: {
    learnerId,
    anonymousId,
    appVersion: "1.0.0-alpha.12",
    platform: "ios",
  },
  name: "mission_completed",
  properties: {
    missionId: "056",
    sequence: 56,
    score: 91,
    xpEarned: 50,
  },
});
```

Open learner privacy controls at:

`/settings/privacy`

Open the product-health dashboard foundation at:

`/admin/analytics`

Before production launch, restrict dashboard access to authorized internal
roles and add a scheduled retention cohort calculation.
