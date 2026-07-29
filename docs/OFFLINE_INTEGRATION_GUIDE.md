# Offline Integration Guide

Apply:

`supabase/migrations/011_offline_sync_tracking.sql`

Cache a mission:

```ts
await downloadMissionForOfflineUse(
  missionSource,
  missionId,
  "en"
);
```

Write progress offline-first:

```ts
await saveMissionProgressOfflineFirst({
  learnerId,
  missionId,
  payload,
  onlineWriter,
});
```

Process queued writes:

```ts
await processSyncQueue(syncTransport);
```

Open offline management at:

`/settings/offline`

The application should call the sync engine after authentication, after
network reconnection, and when returning to the foreground.
