# Notification Integration Guide

Apply:

`supabase/migrations/010_notification_preferences.sql`

Configure notifications after authentication:

```ts
await bootstrapLearnerNotifications({
  learnerId,
  language: "en",
  practicedToday: false,
});
```

Open notification settings at:

`/settings/notifications`

Production remote push delivery still requires:

- Expo project credentials
- APNs configuration for iOS
- FCM configuration for Android
- secure server-side delivery
- delivery receipt processing
