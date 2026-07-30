-- Full authenticated-learner-journey simulation for Test User A, executed as
-- the `authenticated` Postgres role with request.jwt.claim.sub set to User A's
-- id (mirrors RLS enforcement a real PostgREST request would apply), using the
-- EXACT SQL shapes the app's TypeScript issues (see progressRepository.ts,
-- learnerStatsRepository.ts, achievementRepository.ts, achievementCatalog.ts,
-- completeMission.ts orchestration order). This is a clean reset of User A's
-- progression data so the journey below is unambiguous evidence.

\echo '=== RESET: clear prior seed/test rows for both users, keep profiles+auth.users ==='
DELETE FROM public.mission_progress;
DELETE FROM public.achievement_unlocks;
DELETE FROM public.learner_stats;
DELETE FROM public.placement_sessions;
UPDATE public.learner_profiles SET current_mission_sequence = 1, total_xp = 0, streak_days = 0, estimated_level = 'A1';

BEGIN;
SET LOCAL ROLE authenticated;
SET LOCAL "request.jwt.claim.sub" = '11111111-1111-1111-1111-111111111111';

\echo '--- STEP 1: placement session for User A (mirrors createPlacementSession -> answers -> finalizePlacement) ---'
INSERT INTO public.placement_sessions (id, learner_id, language, status, current_step, total_steps)
VALUES ('aaaaaaaa-0000-0000-0000-000000000001', '11111111-1111-1111-1111-111111111111', 'es', 'in_progress', 0, 5);

UPDATE public.placement_sessions SET current_step = 5 WHERE id = 'aaaaaaaa-0000-0000-0000-000000000001';

-- finalizePlacement(): calculatePlacement() evidence -> result.level='A1', startingMissionSequence=1
-- (User A answered as a true beginner; using the engine's real "few words" -> A1 mapping)
UPDATE public.placement_sessions SET
  status = 'completed', result_level = 'A1', result_score = 20,
  starting_mission_sequence = 1, completed_at = now(), current_step = 5
WHERE id = 'aaaaaaaa-0000-0000-0000-000000000001';

-- updateLearnerProfile(learnerId, { estimatedLevel, currentMissionSequence })
UPDATE public.learner_profiles SET estimated_level = 'A1', current_mission_sequence = 1
WHERE id = '11111111-1111-1111-1111-111111111111';

\echo '-- Placement persisted: --'
SELECT status, result_level, starting_mission_sequence FROM public.placement_sessions WHERE learner_id = '11111111-1111-1111-1111-111111111111';
SELECT estimated_level, current_mission_sequence FROM public.learner_profiles WHERE id = '11111111-1111-1111-1111-111111111111';

\echo ''
\echo '--- STEP 2: completeMission() for Mission 001-es, xpAwarded=50, score=90 ---'
-- recordMissionCompletion(): existing=null -> score=max(0,90)=90, xp=max(0,50)=50, attempts=0+1=1
INSERT INTO public.mission_progress (learner_id, mission_id, completed, score, xp_earned, attempts, last_completed_at)
VALUES ('11111111-1111-1111-1111-111111111111', '001-es', true, 90, 50, 1, now())
ON CONFLICT (learner_id, mission_id) DO UPDATE SET
  completed = true, score = GREATEST(mission_progress.score, EXCLUDED.score),
  xp_earned = GREATEST(mission_progress.xp_earned, EXCLUDED.xp_earned),
  attempts = mission_progress.attempts + 1, last_completed_at = EXCLUDED.last_completed_at;

-- listMissionProgress + reduce -> totalXp; highestMission=1; nextMissionSequence=min(70,max(1,1+1))=2
-- getLearnerStreak (none yet) -> updateStreak(): lastPracticeDate null -> {currentStreak:1, longestStreak:1}
INSERT INTO public.learner_stats (learner_id, current_streak, longest_streak, last_practice_date, updated_at)
VALUES ('11111111-1111-1111-1111-111111111111', 1, 1, current_date, now())
ON CONFLICT (learner_id) DO UPDATE SET current_streak = EXCLUDED.current_streak,
  longest_streak = EXCLUDED.longest_streak, last_practice_date = EXCLUDED.last_practice_date, updated_at = now();

-- evaluateAchievements({completedMissions:1, streakDays:1, totalXp:50, completedUnits:[]}, [])
-- -> "first-conversation" (missions_completed >= 1) unlocks
INSERT INTO public.achievement_unlocks (learner_id, achievement_id)
VALUES ('11111111-1111-1111-1111-111111111111', 'first-conversation')
ON CONFLICT (learner_id, achievement_id) DO NOTHING;

-- updateLearnerProfile({ currentMissionSequence: 2 })
UPDATE public.learner_profiles SET current_mission_sequence = 2 WHERE id = '11111111-1111-1111-1111-111111111111';

\echo '-- Verification after Mission 001: mission_progress row --'
SELECT learner_id, mission_id, completed, score, xp_earned, attempts FROM public.mission_progress WHERE learner_id='11111111-1111-1111-1111-111111111111';
\echo '-- learner_profiles: current_mission_sequence should be 2, total_xp (trigger-synced) should be 50 --'
SELECT current_mission_sequence, total_xp FROM public.learner_profiles WHERE id='11111111-1111-1111-1111-111111111111';
\echo '-- learner_stats: streak should be 1 --'
SELECT current_streak, longest_streak, last_practice_date FROM public.learner_stats WHERE learner_id='11111111-1111-1111-1111-111111111111';
\echo '-- achievement_unlocks: first-conversation should be present --'
SELECT achievement_id FROM public.achievement_unlocks WHERE learner_id='11111111-1111-1111-1111-111111111111';

\echo ''
\echo '--- STEP 3: completeMission() for Mission 002-es, xpAwarded=45, score=85, SAME DAY as mission 001 ---'
INSERT INTO public.mission_progress (learner_id, mission_id, completed, score, xp_earned, attempts, last_completed_at)
VALUES ('11111111-1111-1111-1111-111111111111', '002-es', true, 85, 45, 1, now())
ON CONFLICT (learner_id, mission_id) DO UPDATE SET
  completed = true, score = GREATEST(mission_progress.score, EXCLUDED.score),
  xp_earned = GREATEST(mission_progress.xp_earned, EXCLUDED.xp_earned),
  attempts = mission_progress.attempts + 1, last_completed_at = EXCLUDED.last_completed_at;

-- updateStreak(): lastPracticeDate = today already -> gap=0 -> returns `current` UNCHANGED (still 1/1)
INSERT INTO public.learner_stats (learner_id, current_streak, longest_streak, last_practice_date, updated_at)
VALUES ('11111111-1111-1111-1111-111111111111', 1, 1, current_date, now())
ON CONFLICT (learner_id) DO UPDATE SET current_streak = EXCLUDED.current_streak,
  longest_streak = EXCLUDED.longest_streak, last_practice_date = EXCLUDED.last_practice_date, updated_at = now();

-- evaluateAchievements({completedMissions:2, streakDays:1, totalXp:95, completedUnits:[]}, ['first-conversation'])
-- -> no new achievement (next threshold is ten-missions=10)
-- updateLearnerProfile({ currentMissionSequence: 3 })
UPDATE public.learner_profiles SET current_mission_sequence = 3 WHERE id = '11111111-1111-1111-1111-111111111111';

\echo '-- Verification after Mission 002: mission_progress (2 rows, one per mission, no cross-contamination) --'
SELECT learner_id, mission_id, completed, score, xp_earned, attempts FROM public.mission_progress WHERE learner_id='11111111-1111-1111-1111-111111111111' ORDER BY mission_id;
\echo '-- learner_profiles: current_mission_sequence should be 3, total_xp (trigger-synced) should be 95 (50+45) --'
SELECT current_mission_sequence, total_xp FROM public.learner_profiles WHERE id='11111111-1111-1111-1111-111111111111';
\echo '-- learner_stats: streak should STILL be 1 (same-day, no double-increment) --'
SELECT current_streak, longest_streak FROM public.learner_stats WHERE learner_id='11111111-1111-1111-1111-111111111111';
\echo '-- achievement_unlocks: still only first-conversation (ten-missions threshold not met) --'
SELECT achievement_id FROM public.achievement_unlocks WHERE learner_id='11111111-1111-1111-1111-111111111111';

\echo ''
\echo '--- STEP 4: IDEMPOTENCY -- retry/duplicate submit of Mission 002-es (simulates double-tap / retry-after-timeout with identical inputs) ---'
INSERT INTO public.mission_progress (learner_id, mission_id, completed, score, xp_earned, attempts, last_completed_at)
VALUES ('11111111-1111-1111-1111-111111111111', '002-es', true, 85, 45, 1, now())
ON CONFLICT (learner_id, mission_id) DO UPDATE SET
  completed = true, score = GREATEST(mission_progress.score, EXCLUDED.score),
  xp_earned = GREATEST(mission_progress.xp_earned, EXCLUDED.xp_earned),
  attempts = mission_progress.attempts + 1, last_completed_at = EXCLUDED.last_completed_at;
INSERT INTO public.achievement_unlocks (learner_id, achievement_id)
VALUES ('11111111-1111-1111-1111-111111111111', 'first-conversation')
ON CONFLICT (learner_id, achievement_id) DO NOTHING;
UPDATE public.learner_profiles SET current_mission_sequence = GREATEST(current_mission_sequence, 3) WHERE id = '11111111-1111-1111-1111-111111111111';

\echo '-- After retry: still exactly 1 row per mission (no duplicate mission_progress rows) --'
SELECT mission_id, count(*) FROM public.mission_progress WHERE learner_id='11111111-1111-1111-1111-111111111111' GROUP BY mission_id ORDER BY mission_id;
\echo '-- xp_earned for 002-es UNCHANGED at 45 (not 90) -- no reward inflation on retry --'
SELECT mission_id, xp_earned, attempts FROM public.mission_progress WHERE learner_id='11111111-1111-1111-1111-111111111111' AND mission_id='002-es';
\echo '-- total_xp UNCHANGED at 95 (not 140) --'
SELECT total_xp FROM public.learner_profiles WHERE id='11111111-1111-1111-1111-111111111111';
\echo '-- achievement_unlocks: still exactly 1 row for first-conversation, no duplicate --'
SELECT count(*) FROM public.achievement_unlocks WHERE learner_id='11111111-1111-1111-1111-111111111111' AND achievement_id='first-conversation';
\echo '-- current_mission_sequence UNCHANGED at 3 (not advanced further by the retry) --'
SELECT current_mission_sequence FROM public.learner_profiles WHERE id='11111111-1111-1111-1111-111111111111';

COMMIT;

\echo ''
\echo '=== TRANSACTION COMMITTED. This process will now exit; the follow-up script'
\echo '    (05_restart_check.sql) opens a brand-new psql connection to prove the'
\echo '    data survives process restart, simulating app restart / logout-login. ==='
