-- Test User B creation + auto-profile verification
INSERT INTO auth.users (id, email, raw_user_meta_data) VALUES
  ('22222222-2222-2222-2222-222222222222', 'test-user-b@example.com',
   '{"display_name":"Test User B","native_language":"en","learning_language":"es"}'::jsonb);

\echo '=== USER B PROFILE AUTO-CREATED ==='
SELECT id, display_name, native_language, learning_language, estimated_level,
       current_mission_sequence, total_xp
FROM public.learner_profiles WHERE id = '22222222-2222-2222-2222-222222222222';

\echo '=== BOTH PROFILES EXIST, INDEPENDENT ==='
SELECT id, display_name, current_mission_sequence, total_xp FROM public.learner_profiles ORDER BY display_name;

-- Seed some rows to test isolation against: give each user a mission_progress
-- row, a learner_stats row, an achievement_unlocks row, and a placement_sessions row.
INSERT INTO public.mission_progress (learner_id, mission_id, completed, score, xp_earned, attempts, last_completed_at)
VALUES ('11111111-1111-1111-1111-111111111111', '001-es', true, 90, 50, 1, now());
INSERT INTO public.mission_progress (learner_id, mission_id, completed, score, xp_earned, attempts, last_completed_at)
VALUES ('22222222-2222-2222-2222-222222222222', '001-es', true, 80, 50, 1, now());

INSERT INTO public.learner_stats (learner_id, current_streak, longest_streak, last_practice_date)
VALUES ('11111111-1111-1111-1111-111111111111', 1, 1, current_date);
INSERT INTO public.learner_stats (learner_id, current_streak, longest_streak, last_practice_date)
VALUES ('22222222-2222-2222-2222-222222222222', 1, 1, current_date);

INSERT INTO public.achievement_unlocks (learner_id, achievement_id) VALUES
  ('11111111-1111-1111-1111-111111111111', 'first_mission');
INSERT INTO public.achievement_unlocks (learner_id, achievement_id) VALUES
  ('22222222-2222-2222-2222-222222222222', 'first_mission');

INSERT INTO public.placement_sessions (learner_id, language, status, current_step, total_steps)
VALUES ('11111111-1111-1111-1111-111111111111', 'es', 'completed', 5, 5);
INSERT INTO public.placement_sessions (learner_id, language, status, current_step, total_steps)
VALUES ('22222222-2222-2222-2222-222222222222', 'es', 'completed', 5, 5);

\echo '=== SEED DATA SUMMARY (superuser view, bypasses RLS) ==='
SELECT 'mission_progress' t, learner_id, count(*) FROM public.mission_progress GROUP BY 1,2
UNION ALL
SELECT 'learner_stats', learner_id, count(*) FROM public.learner_stats GROUP BY 1,2
UNION ALL
SELECT 'achievement_unlocks', learner_id, count(*) FROM public.achievement_unlocks GROUP BY 1,2
UNION ALL
SELECT 'placement_sessions', learner_id, count(*) FROM public.placement_sessions GROUP BY 1,2
ORDER BY 1,2;

-- Sanity: confirm 'authenticated' role is NOT the table owner (so RLS applies to it)
\echo '=== TABLE OWNERSHIP CHECK ==='
SELECT tablename, tableowner FROM pg_tables WHERE schemaname='public' AND tablename IN
  ('learner_profiles','mission_progress','achievement_unlocks','learner_stats','placement_sessions');

\echo '========================================================'
\echo '=== RLS TEST 1: as User A (jwt.claim.sub = User A id) ==='
\echo '========================================================'
BEGIN;
SET LOCAL ROLE authenticated;
SET LOCAL "request.jwt.claim.sub" = '11111111-1111-1111-1111-111111111111';
SELECT current_user AS acting_as, current_setting('request.jwt.claim.sub', true) AS jwt_sub;

\echo '-- User A SELECT own learner_profiles (expect 1 row, own data) --'
SELECT id, display_name FROM public.learner_profiles;

\echo '-- User A SELECT own mission_progress (expect 1 row, own data only) --'
SELECT learner_id, mission_id, score FROM public.mission_progress;

\echo '-- User A SELECT own achievement_unlocks (expect 1 row, own data only) --'
SELECT learner_id, achievement_id FROM public.achievement_unlocks;

\echo '-- User A SELECT own learner_stats (expect 1 row, own data only) --'
SELECT learner_id, current_streak FROM public.learner_stats;

\echo '-- User A SELECT own placement_sessions (expect 1 row, own data only) --'
SELECT learner_id, status FROM public.placement_sessions;

\echo '-- User A attempts direct filtered SELECT of User B row by id (expect 0 rows, not an error, RLS silently filters) --'
SELECT id, display_name FROM public.learner_profiles WHERE id = '22222222-2222-2222-2222-222222222222';
SELECT learner_id, score FROM public.mission_progress WHERE learner_id = '22222222-2222-2222-2222-222222222222';

\echo '-- User A attempts UPDATE of User B profile (expect 0 rows affected) --'
UPDATE public.learner_profiles SET display_name = 'HACKED' WHERE id = '22222222-2222-2222-2222-222222222222';

\echo '-- User A attempts UPDATE of User B mission_progress (expect 0 rows affected) --'
UPDATE public.mission_progress SET score = 0 WHERE learner_id = '22222222-2222-2222-2222-222222222222';

\echo '-- Confirm User B row was NOT modified by the above (verify via bypassrls-equivalent superuser check after rollback below) --'
ROLLBACK;

\echo '========================================================'
\echo '=== RLS TEST 2: as User B (jwt.claim.sub = User B id) ==='
\echo '========================================================'
BEGIN;
SET LOCAL ROLE authenticated;
SET LOCAL "request.jwt.claim.sub" = '22222222-2222-2222-2222-222222222222';
SELECT current_user AS acting_as, current_setting('request.jwt.claim.sub', true) AS jwt_sub;

\echo '-- User B SELECT learner_profiles (expect 1 row: only own) --'
SELECT id, display_name FROM public.learner_profiles;

\echo '-- User B SELECT mission_progress (expect 1 row: only own) --'
SELECT learner_id, mission_id, score FROM public.mission_progress;

\echo '-- User B attempts direct SELECT of User A row by id (expect 0 rows) --'
SELECT id, display_name FROM public.learner_profiles WHERE id = '11111111-1111-1111-1111-111111111111';

\echo '-- User B attempts INSERT achievement into User A account (expect ERROR: RLS WITH CHECK violation) --'
INSERT INTO public.achievement_unlocks (learner_id, achievement_id) VALUES
  ('11111111-1111-1111-1111-111111111111', 'forged_by_user_b');
ROLLBACK;

\echo '=========================================================='
\echo '=== RLS TEST 3: unauthenticated (anon role, no jwt sub) ==='
\echo '=========================================================='
BEGIN;
SET LOCAL ROLE anon;
SELECT current_user AS acting_as, current_setting('request.jwt.claim.sub', true) AS jwt_sub;

\echo '-- anon SELECT learner_profiles (expect 0 rows) --'
SELECT id, display_name FROM public.learner_profiles;

\echo '-- anon SELECT mission_progress (expect 0 rows) --'
SELECT learner_id, mission_id FROM public.mission_progress;

\echo '-- anon SELECT achievement_unlocks (expect 0 rows) --'
SELECT learner_id, achievement_id FROM public.achievement_unlocks;

\echo '-- anon attempts INSERT into achievement_unlocks (expect ERROR: RLS WITH CHECK violation, no INSERT policy applies to anon since jwt.sub is null) --'
INSERT INTO public.achievement_unlocks (learner_id, achievement_id) VALUES
  ('11111111-1111-1111-1111-111111111111', 'anon_forged');
ROLLBACK;

\echo '=== POST-TEST INTEGRITY CHECK (superuser, bypasses RLS): confirm no cross-user writes landed ==='
SELECT id, display_name FROM public.learner_profiles ORDER BY display_name;
SELECT learner_id, mission_id, score FROM public.mission_progress ORDER BY learner_id;
SELECT learner_id, achievement_id FROM public.achievement_unlocks ORDER BY learner_id;
