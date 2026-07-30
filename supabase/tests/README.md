# Phase 3 SQL verification harness

These scripts are the reproducible SQL test process referenced by
`docs/PHASE3_LIVE_SUPABASE_E2E_REPORT.md` and `docs/PHASE3_RLS_VERIFICATION.md`.
They were written and executed against a real (non-Docker) PostgreSQL 16
instance in the audit environment, because that environment could not reach
Docker Hub or `*.supabase.co` (both blocked by egress policy — see the E2E
report §A). They are checked in so the same checks can be re-run against a
real Supabase project once one is reachable.

## Running against a real Supabase project (recommended)

Supabase's Postgres already has the real `auth` schema, `anon`/`authenticated`
roles, and an `auth.uid()` that reads the `request.jwt.claim.sub` GUC — the
same convention these scripts use. Run directly against the project's
Postgres connection string (Dashboard → Project Settings → Database):

```bash
psql "$SUPABASE_DB_URL" -v ON_ERROR_STOP=1 -f 01_rls_isolation_test.sql
psql "$SUPABASE_DB_URL" -v ON_ERROR_STOP=1 -f 02_mission_journey_and_idempotency_test.sql
```

Do **not** run `00_local_auth_stub.sql` against a real project — it creates a
minimal stand-in `auth` schema that a real Supabase project already has;
running it there is unnecessary and `auth.users` there is owned by the
platform, not something to insert into directly (use real `supabase.auth.signUp`
to create test users instead, then substitute their real UUIDs into
`01_rls_isolation_test.sql` / `02_mission_journey_and_idempotency_test.sql`
in place of the placeholder `11111111-...` / `22222222-...` ids).

## Running against a scratch plain-Postgres instance (what this audit did)

No local Supabase (Docker) and no hosted Supabase were reachable from this
audit's environment. As a substitute, all 19 real migrations were applied
unmodified against a plain PostgreSQL 16 instance with a minimal hand-built
`auth` schema stand-in, sufficient to exercise the real RLS policies via
role/GUC simulation. This is **not** a substitute for GoTrue/PostgREST/the
Supabase client SDK — no HTTP layer, no JWT issuance, no client-library
verification happens this way. It only proves the SQL/RLS layer.

```bash
createdb yacasi_test
psql -d yacasi_test -v ON_ERROR_STOP=1 -f 00_local_auth_stub.sql
for f in ../migrations/*.sql; do psql -d yacasi_test -v ON_ERROR_STOP=1 -f "$f"; done
psql -d yacasi_test -v ON_ERROR_STOP=1 -f 01_rls_isolation_test.sql
psql -d yacasi_test -v ON_ERROR_STOP=1 -f 02_mission_journey_and_idempotency_test.sql
```

## What each script proves

- **`01_rls_isolation_test.sql`** — creates two learners (Test User A/B),
  confirms the `handle_new_user()` trigger auto-creates their
  `learner_profiles` row, seeds one row per learner in
  `mission_progress`/`learner_stats`/`achievement_unlocks`/`placement_sessions`,
  then asserts row-level security as User A, as User B, and as an
  unauthenticated `anon` role — each can only read/write their own rows, and
  unauthenticated access returns nothing / is rejected.
- **`02_mission_journey_and_idempotency_test.sql`** — replays the exact
  upsert/insert shapes `completeMission()` and its collaborators issue
  (`recordMissionCompletion`, `saveLearnerStreak`, `unlockAchievements`,
  `updateLearnerProfile`) for a placement completion plus Mission 001 and
  Mission 002, then repeats the Mission 002 completion a second time to
  prove no duplicate row, no XP/streak/achievement inflation, and no
  further `current_mission_sequence` advancement on retry.
