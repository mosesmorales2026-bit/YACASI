-- Migration 001 enabled RLS on achievement_unlocks with only a SELECT
-- policy ("Users read own achievements"). No migration ever added an
-- INSERT policy, so the client-side unlockAchievements() upsert (called
-- from completeMission() for every mission completion, including the
-- "first-conversation" achievement that unlocks on the learner's very
-- first completed mission) is rejected by RLS with no policy covering
-- the write. Found during Phase 2 while wiring completeMission() into
-- every mission's completion path for the first time.
create policy "Users insert own achievements" on public.achievement_unlocks
  for insert
  with check (auth.uid() = learner_id);
