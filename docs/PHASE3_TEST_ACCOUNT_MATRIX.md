# Phase 3 Test Account Matrix

Companion to `docs/PHASE3_LIVE_SUPABASE_E2E_REPORT.md`. Records the two test
accounts used for Phase 3 verification and the exact state of their data at
each checkpoint.

**Important scope note:** no real Supabase project was reachable from this
audit's environment (both local Docker-based Supabase and hosted Supabase
are blocked by the environment's egress policy — see the E2E report §A).
Both accounts below were created and driven through the full journey against
a real PostgreSQL 16 instance running the project's real, unmodified
migrations (001–019), with a minimal `auth` schema stand-in and SQL-level
role/GUC simulation of Supabase's PostgREST/RLS enforcement (see
`supabase/tests/README.md`). This proves the schema, triggers, RLS policies,
and the app's exact upsert logic all behave correctly — it does **not**
exercise GoTrue, PostgREST, or the `@supabase/supabase-js` client library
itself. Every claim below is scoped accordingly and is reproducible via
`supabase/tests/02_mission_journey_and_idempotency_test.sql`.

## Test User A

| Field | Value |
|---|---|
| Simulated `auth.users.id` | `11111111-1111-1111-1111-111111111111` |
| Email (test placeholder, not a real inbox) | `test-user-a@example.com` |
| Display name | Test User A |
| Native language | en |
| Learning language | es |

### Checkpoint: account creation (`handle_new_user()` trigger)

Auto-created `learner_profiles` row, verified immediately after the simulated
`auth.users` insert, with no application code involved — proves migration
002's trigger works against the real migration SQL:

| Column | Value |
|---|---|
| `estimated_level` | A1 |
| `current_mission_sequence` | 1 |
| `total_xp` | 0 |
| `display_name` / `native_language` / `learning_language` | correctly sourced from signup metadata |

### Checkpoint: placement completed

| Column | Value |
|---|---|
| `placement_sessions.status` | completed |
| `placement_sessions.result_level` | A1 |
| `placement_sessions.starting_mission_sequence` | 1 |
| `learner_profiles.estimated_level` | A1 |
| `learner_profiles.current_mission_sequence` | 1 |

### Checkpoint: after Mission 001 (`001-es`, score 90, xp 50)

| Table | Result |
|---|---|
| `mission_progress` | 1 row: `completed=true, score=90, xp_earned=50, attempts=1` |
| `learner_profiles.total_xp` | 50 (trigger-synced from `mission_progress`) |
| `learner_profiles.current_mission_sequence` | 2 |
| `learner_stats` | `current_streak=1, longest_streak=1, last_practice_date=today` |
| `achievement_unlocks` | `first-conversation` (missions_completed ≥ 1) |

### Checkpoint: after Mission 002 (`002-es`, score 85, xp 45, same day)

| Table | Result |
|---|---|
| `mission_progress` | 2 rows, one per mission — no cross-contamination |
| `learner_profiles.total_xp` | 95 (50 + 45) |
| `learner_profiles.current_mission_sequence` | 3 |
| `learner_stats` | **unchanged** at `current_streak=1` (same-day practice does not double-increment) |
| `achievement_unlocks` | still only `first-conversation` (`ten-missions` threshold not met) |

### Checkpoint: duplicate/retry submission of Mission 002 (idempotency)

Simulates a double-tap or retry-after-timeout resubmitting identical inputs:

| Metric | Before retry | After retry | Inflated? |
|---|---|---|---|
| `mission_progress` rows for `002-es` | 1 | 1 | No — no duplicate row |
| `002-es` xp_earned | 45 | 45 | No — `GREATEST()`/`Math.max()` semantics |
| `attempts` | 1 | 2 | Expected — attempts tracks tries, not completions |
| `learner_profiles.total_xp` | 95 | 95 | No |
| `achievement_unlocks` count for `first-conversation` | 1 | 1 | No — `ON CONFLICT DO NOTHING` |
| `current_mission_sequence` | 3 | 3 | No — did not advance further |

### Checkpoint: "restart" (fresh database connection, simulating app cold-start / logout-login)

A brand-new `psql` process (no shared session state with the one that wrote
the data) queried the same rows and got identical results — see
`docs/PHASE3_LIVE_SUPABASE_E2E_REPORT.md` §F for the full transcript. All
values matched exactly: `current_mission_sequence=3`, `total_xp=95`, both
mission rows present with correct scores, streak intact, achievement intact,
placement result intact.

**Minor finding (not a blocker):** `learner_profiles.streak_days` remained
`0` throughout — this column is written nowhere in the codebase (grep-
confirmed) and read by nothing in any screen; the app's real streak source
of truth is `learner_stats.current_streak`/`longest_streak`. Logged in
`docs/IMPLEMENTATION_GAP_REGISTER.md` as a dead/orphaned column, not a
user-facing defect.

## Test User B

| Field | Value |
|---|---|
| Simulated `auth.users.id` | `22222222-2222-2222-2222-222222222222` |
| Email (test placeholder) | `test-user-b@example.com` |
| Display name | Test User B |
| Native language | en |
| Learning language | es |

Used exclusively for the two-way RLS isolation test — see
`docs/PHASE3_RLS_VERIFICATION.md` for full method and results. Account
creation trigger verified correct and independent of Test User A's:
`estimated_level=A1, current_mission_sequence=1, total_xp=0`, seeded with its
own `mission_progress`/`learner_stats`/`achievement_unlocks`/
`placement_sessions` rows for isolation testing.

## Reproducing this matrix

```bash
createdb yacasi_test
cd supabase/tests
psql -d yacasi_test -v ON_ERROR_STOP=1 -f 00_local_auth_stub.sql
for f in ../migrations/*.sql; do psql -d yacasi_test -v ON_ERROR_STOP=1 -f "$f"; done
psql -d yacasi_test -v ON_ERROR_STOP=1 -f 01_rls_isolation_test.sql
psql -d yacasi_test -v ON_ERROR_STOP=1 -f 02_mission_journey_and_idempotency_test.sql
```
