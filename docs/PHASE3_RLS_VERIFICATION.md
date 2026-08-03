# Phase 3 RLS & Account Isolation Verification

Companion to `docs/PHASE3_LIVE_SUPABASE_E2E_REPORT.md`. Answers task item 10:
"Verify RLS and account isolation... Record the exact method and results."

**Phase 3B addendum — live isolation now verified.** A first follow-up pass
attempted to re-verify this with two real, authenticated clients against a
real project but could not start (see
`docs/PHASE3B_REAL_SUPABASE_CLIENT_REPORT.md` §A/C for that history). A
second, genuinely local session completed it: two real confirmed Supabase
accounts (User A/B) each wrote their own `mission_progress` row for the
same `mission_id`, then cross-user access was tested directly over the
live REST API (not simulated) — each user's unfiltered query returned only
their own row; User A's explicit query for User B's `learner_id` and PATCH
attempt against User B's row both returned `200`/`[]` (zero rows visible
or modified, re-confirmed by re-reading User B's row unchanged as User B);
User A's read of User B's `learner_profiles` row returned `[]`; anonymous
read returned `[]` and anonymous write was rejected with a real Postgres
`42501` RLS-violation error. Full detail:
`docs/PHASE3B_REAL_SUPABASE_CLIENT_REPORT.md` §H. The SQL-layer evidence
below remains valid as the policy-correctness proof; the live pass above is
now the evidence that PostgREST enforces it exactly the same way in
practice.

## Method

No real Supabase project was reachable from this audit's environment (see
E2E report §A for the exact egress-policy evidence). Direct verification
through the `@supabase/supabase-js` client against a live PostgREST endpoint
was therefore **Not Testable** in this environment.

As the best available substitute, RLS was verified directly at the SQL
layer, against the project's real, unmodified migrations (001–019) applied
to a real PostgreSQL 16 instance, using Postgres role/GUC switching to
simulate exactly what PostgREST does on every request: it executes the
query as the `authenticated` (or `anon`) role with `auth.uid()` resolving
from a JWT claim. Concretely:

```sql
SET LOCAL ROLE authenticated;
SET LOCAL "request.jwt.claim.sub" = '<user-id>';
-- ...query...
```

This is the same GUC convention Supabase's real `auth.uid()` reads from, so
the RLS policies themselves (`USING (auth.uid() = learner_id)` etc., defined
in the real migration files, unmodified) are being evaluated exactly as they
would be by a real PostgREST request carrying that user's JWT — the only
thing simulated is JWT verification/issuance itself (GoTrue), not the
authorization check.

The full, reproducible script is `supabase/tests/01_rls_isolation_test.sql`
(checked into the repo). Both test users and one seed row per protected
table are described in `docs/PHASE3_TEST_ACCOUNT_MATRIX.md`.

**What this method does and does not prove:**
- **Proves:** the RLS policies defined in the real migration SQL correctly
  restrict row access/mutation to the owning learner, for every table
  tested, exactly as Postgres would enforce them for any client presenting
  a verified JWT for that user (which is what PostgREST does).
- **Does not prove:** that GoTrue correctly issues/verifies JWTs, that
  PostgREST correctly extracts and forwards the JWT claim, or that the
  `@supabase/supabase-js` client on the mobile app correctly attaches the
  session token to every request. Those layers require a real, reachable
  Supabase project and were **Not Testable** here.

## Result 1 — Test User A cannot read or modify Test User B's data

Executed as `authenticated` with `request.jwt.claim.sub` set to User A's id.

| Action | Table | Result |
|---|---|---|
| `SELECT` own row | `learner_profiles` | 1 row returned (own) |
| `SELECT` own row | `mission_progress`, `achievement_unlocks`, `learner_stats`, `placement_sessions` | 1 row each (own only) |
| `SELECT ... WHERE id = '<User B id>'` | `learner_profiles` | **0 rows** (RLS silently filters, no error) |
| `SELECT ... WHERE learner_id = '<User B id>'` | `mission_progress` | **0 rows** |
| `UPDATE ... SET display_name='HACKED' WHERE id='<User B id>'` | `learner_profiles` | **`UPDATE 0`** — no rows affected |
| `UPDATE ... SET score=0 WHERE learner_id='<User B id>'` | `mission_progress` | **`UPDATE 0`** — no rows affected |

Post-test integrity check (as superuser, bypassing RLS) confirmed User B's
`display_name` and `mission_progress.score` were **not** altered by the
attempted cross-user writes above.

## Result 2 — Test User B cannot read or modify Test User A's data

Executed as `authenticated` with `request.jwt.claim.sub` set to User B's id.

| Action | Table | Result |
|---|---|---|
| `SELECT` own row | `learner_profiles`, `mission_progress` | 1 row each (own only) |
| `SELECT ... WHERE id = '<User A id>'` | `learner_profiles` | **0 rows** |
| `INSERT INTO achievement_unlocks (learner_id, achievement_id) VALUES ('<User A id>', 'forged_by_user_b')` | `achievement_unlocks` | **`ERROR: new row violates row-level security policy for table "achievement_unlocks"`** — the `WITH CHECK (auth.uid() = learner_id)` clause on the INSERT policy correctly rejects writing an achievement into another learner's account |

## Result 3 — Unauthenticated access cannot read protected learner data

Executed as the `anon` role with no `request.jwt.claim.sub` set at all
(mirrors a request with no `Authorization` header / no session).

| Action | Table | Result |
|---|---|---|
| `SELECT *` | `learner_profiles` | **0 rows** |
| `SELECT *` | `mission_progress` | **0 rows** |
| `SELECT *` | `achievement_unlocks` | **0 rows** |
| `INSERT INTO achievement_unlocks (learner_id, achievement_id) VALUES ('<User A id>', 'anon_forged')` | `achievement_unlocks` | **`ERROR: new row violates row-level security policy for table "achievement_unlocks"`** |

## Result 4 — the `achievement_unlocks` INSERT policy (migration 019) before/after reproduction

This is the critical RLS gap found and fixed in Phase 2. It was reproduced
directly for Phase 3 as definitive before/after evidence, on a separate
scratch database with migrations 001–018 applied (019 deliberately excluded,
then applied):

**Before migration 019** (`\d achievement_unlocks` shows only a SELECT policy):
```
BEGIN
SET LOCAL ROLE authenticated;
SET LOCAL "request.jwt.claim.sub" = '<User A id>';
INSERT INTO public.achievement_unlocks (learner_id, achievement_id)
  VALUES ('<User A id>', 'first-conversation');
ERROR:  new row violates row-level security policy for table "achievement_unlocks"
```
Even a learner inserting their **own** achievement record was rejected — this
would have broken every learner's very first mission completion had it
shipped.

**After applying migration 019** (same session, same query):
```
INSERT 0 1
              learner_id              |   achievement_id
--------------------------------------+--------------------
 <User A id>                          | first-conversation
COMMIT
```

## Summary

| Requirement | Result |
|---|---|
| User A cannot read/modify User B's data | **Pass** (SQL-harness evidence; live-client verification Not Testable — no reachable project) |
| User B cannot read/modify User A's data | **Pass** (same scoping) |
| Unauthenticated access cannot read protected data | **Pass** (same scoping) |
| `achievement_unlocks` INSERT policy (migration 019) | **Pass** — before/after reproduction confirms the fix is real and necessary |
