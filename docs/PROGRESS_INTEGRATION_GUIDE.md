# Progress Integration Guide

Call `completeMission()` after the scenario engine has produced a final score.

```ts
await completeMission({
  learnerId,
  missionId: "056-en",
  score: 92,
  xpAwarded: 560,
});
```

The service persists progress, updates the streak, unlocks achievements, and advances the learner profile.

Apply migration:

`supabase/migrations/003_progress_streaks_dashboard.sql`

The dashboard screen at `app/(tabs)/index.tsx` reads data through `useDashboard()` and `getDashboardSummary()`.
