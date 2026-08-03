# Phase 3 — Live Supabase Environment and End-to-End Progression Verification

Status: **Complete, code-level only.** No real Supabase project was reachable
from this audit's environment. Every requirement below is marked Pass, Fail,
or Not Testable per the phase's own instructions, with exact evidence. See
§A for why, and §P for the explicit list of what remains unverified.

Related: `docs/PHASE3_TEST_ACCOUNT_MATRIX.md`, `docs/PHASE3_RLS_VERIFICATION.md`,
`supabase/tests/` (checked-in reproducible SQL harness), `docs/PHASE2_SUPABASE_PROGRESSION_REPORT.md`
(prior phase, code-level only, read before starting this one).

**Phase 3B addendum — the live-Supabase gap is now closed.** A first
follow-up attempt to run this same verification with a real Supabase
project from a genuinely local session was blocked before it could start —
that session turned out to still be a remote container. See
`docs/PHASE3B_REAL_SUPABASE_CLIENT_REPORT.md` §A–G for that history. A
second, genuinely local session then completed it for real: all 19
migrations applied to the real "YACASI Development" project, two real
confirmed accounts, live sign-in/sign-out/session-restore, live database
writes for placement and mission progress (including a real trigger
syncing `total_xp`), full restart/re-login persistence, and two-user RLS
isolation verified live over the real REST API — see
`docs/PHASE3B_REAL_SUPABASE_CLIENT_REPORT.md` §H for full evidence. The
code-level analysis below (§A–P) remains accurate as the reasoning behind
the implementation; §H is the live confirmation that it behaves the same
way against the real backend.

## A. Why this phase ran code-level only (environment evidence)

Before any code changes, three real-Supabase connection paths were attempted
and ruled out, in this order, with exact evidence:

1. **Local Supabase via Docker (`supabase start`).** Docker's daemon starts
   successfully in this environment, but pulling the Postgres/GoTrue/
   PostgREST images fails:
   ```
   $ docker pull hello-world
   403 Forbidden
   ```
   Confirmed via the environment's egress-proxy status endpoint as a
   genuine organizational policy denial, not a transient failure:
   `kind: connect_rejected, detail: "gateway answered 403 to CONNECT (policy
   denial or upstream failure)", host: "production.cloudfront.docker.com:443"`.
   Per this environment's own documented policy, a 403/407 from the proxy
   must not be retried or routed around — it must be reported. No registry
   mirror or other Docker workaround was attempted.

2. **Hosted Supabase (a real project's `*.supabase.co` URL).**
   ```
   $ curl https://api.supabase.com/
   $ curl https://supabase.com/
   ```
   Both fail with `CONNECT tunnel failed, response 403` — the same
   egress-policy class of denial. This rules out "just provide real
   credentials" as a fix within this environment: even with valid
   credentials, the host itself is unreachable.

3. **Real credentials / pre-configured integration.** No Supabase
   integration is configured for this session (checked available
   connectors), and no `.env` file or environment variable with real
   Supabase credentials exists anywhere in this environment.

Given both routes to a live project were environmentally blocked, the user
was asked how to proceed and explicitly chose: **"Proceed as code-level
only."** The rest of this report documents what was verified under that
constraint, which exceeds simple static code review — see §B.

## B. Substitute verification method actually used

`archive.ubuntu.com` (the OS package mirror) **is** reachable, unlike Docker
Hub or Supabase. This enabled a real, non-Docker PostgreSQL 16 install:

```bash
apt-get install postgresql postgresql-contrib
service postgresql start
```

A minimal hand-built stand-in for Supabase's `auth` schema was created
(`supabase/tests/00_local_auth_stub.sql`: an `auth.users` table, an
`auth.uid()` function reading a `request.jwt.claim.sub` session GUC — the
same convention Supabase's real `auth.uid()` uses — and `anon`/
`authenticated` roles). All 19 real project migrations were then applied,
unmodified, in order, with zero errors. This is **not** Supabase — there is
no GoTrue (JWT issuance/verification), no PostgREST (the HTTP layer the
mobile app actually talks to), and the `@supabase/supabase-js` client was
never exercised against it. It proves the schema, triggers, and RLS
policies are correct at the SQL layer; it does not prove the network/auth
stack the mobile app depends on works. Every item below states explicitly
which layer it covers.

## C. Requirement-by-requirement results

### 1. Connect the app to a real Supabase development project
**Fail (environmentally blocked).** See §A. No real project was reachable;
none was connected.

### 2. Apply and verify all migrations in order, including migration 019
**Pass (SQL layer, not live-project layer).** All 19 migrations
(`001_alpha_product_foundation.sql` through
`019_achievement_unlocks_insert_policy.sql`) applied cleanly against real
PostgreSQL 16 in filename order, zero errors (only benign `NOTICE: trigger
... does not exist, skipping` messages from `DROP TRIGGER IF EXISTS`
statements on a fresh database). Migration 019 specifically verified via a
dedicated before/after reproduction — see `docs/PHASE3_RLS_VERIFICATION.md`
§Result 4.

### 3. Do not commit secrets
**Pass.**
- `.env.example` contains only variable names with placeholder values
  (`EXPO_PUBLIC_SUPABASE_URL=https://your-project.supabase.co`,
  `EXPO_PUBLIC_SUPABASE_ANON_KEY=replace_me`, etc.) — confirmed unchanged,
  no real values present.
- `.gitignore` excludes `.env` and `.env.local`; confirmed no `.env*` file
  other than `.env.example` is tracked (`git ls-files | grep -E
  '^\.env$|^\.env\.local$'` → no output).
- `src/services/supabase/client.ts` constructs the client with only
  `env.supabaseUrl` / `env.supabaseAnonKey` (the anon key). Repo-wide grep
  for `SERVICE_ROLE`/`service_role` under `src/` and `app/` → no matches.
  The only match anywhere in the repo is
  `supabase/functions/process-account-deletion/index.ts`, a server-side
  Edge Function — the correct location. Repo-wide grep for any hardcoded
  JWT-shaped string (`eyJ...`) → no matches.

### 4. Verify authentication with real backend responses
**Not Testable (live network layer)**, except failure-path behavior, which
**Passed** — see §D for the full breakdown per sub-item (sign up, email
confirmation, sign in, invalid credentials, sign out, session restore,
password reset).

### 5. Create two isolated test accounts (Test User A, Test User B)
**Pass (SQL layer).** Both created and independently verified — full detail
in `docs/PHASE3_TEST_ACCOUNT_MATRIX.md`. Each account's `handle_new_user()`
trigger correctly and independently populated a `learner_profiles` row with
`estimated_level='A1'`, `current_mission_sequence=1`, `total_xp=0`, and the
correct signup metadata (`display_name`, `native_language`,
`learning_language`).

### 6. Verify placement for Test User A
**Pass (SQL layer — persistence, sequence, dashboard-read logic), Not
Testable (live UI-integration render)**. Placement completion was driven
through the exact SQL shapes `finalizePlacement()` issues
(`completePlacementSession()` then `updateLearnerProfile({estimatedLevel,
currentMissionSequence})`): `placement_sessions.status` → `completed`,
`result_level` → `A1`, `starting_mission_sequence` → `1`,
`learner_profiles.estimated_level` → `A1`. Confirmed the result survives a
brand-new database connection (§F) — the SQL-layer equivalent of "sign out,
sign back in." Whether the Missions/dashboard screens visibly reflect this
in a running app requires a live backend and was **Not Testable** — code
inspection confirms `app/missions.tsx`/`app/home.tsx` read this state via
`useMissionProgress()`/`supabaseMissionSelection.ts` (established in Phase
2, unchanged here).

### 7. Complete Mission 001 and Mission 002 with Test User A
**Pass (SQL layer).** Both missions completed using the app's exact
`completeMission()` orchestration order and payload shapes, replayed in SQL:
`recordMissionCompletion()` → recompute `totalXp`/`nextMissionSequence` →
`updateStreak()`/`saveLearnerStreak()` → `evaluateAchievements()`/
`unlockAchievements()` → `updateLearnerProfile({currentMissionSequence})`.
Full before/after values in `docs/PHASE3_TEST_ACCOUNT_MATRIX.md`.

### 8. After each mission, verify directly in Supabase
**Pass (SQL layer).** For both missions: `mission_progress` row correct
(score, xp, attempts, completed), `learner_profiles.total_xp` correctly
trigger-synced (migration 003's `sync_profile_totals` trigger — confirmed by
comparing the trigger-maintained `total_xp` against a manual
`SUM(xp_earned)` over `mission_progress`, which matched exactly: 50 after
Mission 001, 95 after Mission 002), streak updated correctly (incremented on
Mission 001, correctly held flat on same-day Mission 002 per
`streakEngine.ts`'s gap-≤0 branch), `achievement_unlocks` correct
(`first-conversation` unlocked once, not duplicated), `current_mission_sequence`
advanced correctly (1 → 2 → 3), and — critically — a deliberate duplicate
resubmission of Mission 002 produced **zero** duplicate rows and **zero**
reward inflation (xp stayed 45, not 90; total_xp stayed 95, not 140;
achievement count stayed 1; sequence stayed 3). Full transcript and table in
`docs/PHASE3_TEST_ACCOUNT_MATRIX.md`.

### 9. Restart the app and sign in again; confirm progress remains correct
**Pass (SQL-layer equivalent).** A completely new `psql` process (no shared
in-memory state with the process that wrote the data — the closest SQL-layer
analog to an app cold-start/logout-login) re-queried all of Test User A's
data after the harness process exited and the transaction committed. Every
value matched exactly what was written: `current_mission_sequence=3`,
`total_xp=95`, both mission rows intact, streak intact, achievement intact,
placement result intact. Full transcript in
`docs/PHASE3_TEST_ACCOUNT_MATRIX.md`. Actual app-process restart against a
live backend was **Not Testable** (no reachable project).

### 10. Verify RLS and account isolation
**Pass (SQL layer).** Full method and results in
`docs/PHASE3_RLS_VERIFICATION.md`: User A cannot read/modify User B's data
(confirmed via direct SELECT/UPDATE attempts, both silently filtered to 0
rows and `UPDATE 0`), User B cannot read/modify User A's data (confirmed,
including a blocked forged INSERT), unauthenticated (`anon` role, no JWT
claim) cannot read any protected table (confirmed 0 rows across four
tables) and cannot INSERT (confirmed RLS rejection). Live-client-level
verification (a real unauthenticated fetch through `@supabase/supabase-js`
against a real project) was **Not Testable**.

### 11. Test failure behavior (invalid/unavailable backend)
**Pass.** Two independent pieces of evidence, both against a genuinely
invalid, non-existent host (`https://invalid-yacasi-phase3-test.example.invalid`,
deliberately baked into a fresh `expo export` web build via a temporary,
git-ignored `.env`, then deleted):
1. Driving a real sign-up submission (name/email/password filled, submit
   clicked) through headless Chromium against the exported bundle: after a
   real 6-second network attempt against the invalid host, the UI shows
   **"Unable to connect. Check your internet connection and try again."** —
   sourced from `friendlyAuthError()`'s network-error branch — with zero
   uncaught page errors and the "Create account" button still present and
   enabled for retry. No fake success occurred.
2. `useMissionCompletion.ts` (code inspection, corroborated by the new Jest
   test `progressRepository.test.ts`'s error-propagation test): on any
   thrown error from `completeMission()`, it removes the mission id from
   `settledMissionIds` before setting the error state — explicit code
   comment: `// Allow retry — this mission id did not actually complete.`
   — so a failed completion is never marked settled and can be retried.

### 12. Add reproducible tests
**Pass.** Two layers, both checked into the repo:
- **Jest (pure-logic + mocked-Supabase-boundary tests)**, new
  `jest.config.js` + 6 suites / 33 tests under `src/**/__tests__/`:
  `streakEngine.test.ts` (same-day idempotency, consecutive-day increment,
  gap reset, backdated no-op), `evaluateAchievements.test.ts` (unit-unlock
  calculation: threshold gating, no re-unlock of already-unlocked
  achievements, multi-achievement evaluation), `authRedirect.test.ts`
  (authentication-required redirect logic), `progressRepository.test.ts`
  (progression reads/row-mapping, Supabase-error propagation simulating an
  RLS/auth denial, and idempotent upsert payload verification — captures
  the actual computed upsert payload rather than a hand-typed expectation),
  `achievementRepository.test.ts` (idempotent achievement-unlock upsert
  shape, empty-array no-op), `unitProgress.test.ts` (unit
  accessibility/completion calculation). Run: `npx jest` → `Test Suites: 6
  passed, 6 total. Tests: 33 passed, 33 total.`
- **SQL test process** (`supabase/tests/`, see its `README.md`): the RLS
  isolation and mission-journey-idempotency scripts described above,
  written to also run unmodified against a real Supabase project's
  Postgres connection string, not just the scratch database used here.

### 13. Run install/typecheck/export/regression/new tests
**Pass**, with one honesty note on "existing regression scripts":
- `npm install` — succeeds, 0 install-blocking errors (pre-existing
  transitive `npm audit` advisories only, unchanged from Phase 0/1/2).
- `npx tsc --noEmit` — **0 errors.**
- `npx expo export` — succeeds for **web, iOS, and Android** (web: 1091
  modules; iOS: 4.3MB Hermes bytecode bundle; Android: 4.4MB Hermes
  bytecode bundle).
- Playwright cold-start regression re-run against the freshly exported web
  bundle, same 13-route script used in Phases 0–2: all 13 routes render
  with **zero page errors**, including confirming unauthenticated visitors
  are correctly redirected to sign-up on every gated route
  (`/placement`, `/cafe`, `/coffee-mission`, `/friend-mission`,
  `/scenario-mission`), and `/(tabs)` shows a real graceful
  "Dashboard data is unavailable / Try again" state (no live backend
  configured in this pass) rather than a crash — itself corroborating
  item 11.
- New Jest suite: 33/33 passing (above).
- **`npm run validate:*` scripts were deliberately not run as regression
  evidence.** `docs/IMPLEMENTATION_GAP_REGISTER.md` §K already documents
  these ~25 scripts as "Placeholder (mislabeled as validation)" —
  file-existence and string `.includes()` checks only, never executing the
  app. Running them would not have added real regression evidence; citing
  them as if they did would misrepresent this report's evidence.

### 14. Create the three Phase 3 docs
**Pass.** This file, `docs/PHASE3_TEST_ACCOUNT_MATRIX.md`, and
`docs/PHASE3_RLS_VERIFICATION.md`.

### 15. Update tracking docs
**Pass.** `docs/IMPLEMENTATION_GAP_REGISTER.md` and `docs/BUILD_STATUS.md`
updated (see their diffs). `.env.example` was re-verified against every
`EXPO_PUBLIC_*` variable actually read by the codebase
(`src/config/env.ts`) — already complete and correct from Phase 0; no
changes were needed.

### 16. Mark every requirement Pass/Fail/Not Testable with evidence
**Pass** — this document.

## D. Item 4 detail — authentication sub-behaviors

| Sub-behavior | Result | Evidence |
|---|---|---|
| Sign up | Not Testable | Requires a reachable `auth.signUp()` call against a real project; code path inspected (`supabaseAuthProvider.signUp`) — correct shape, includes a race-safety `upsertLearnerProfile` fallback if the DB trigger hasn't landed yet |
| Email confirmation behavior | Not Testable | `friendlyAuthError()` correctly maps GoTrue's real `"Email not confirmed"` error string to a friendly message, confirming the code expects and handles this state — but whether email confirmation is enabled, and the real end-to-end flow, is a live-project/dashboard-level concern, not something in this codebase |
| Sign in | Not Testable | Requires a reachable `auth.signInWithPassword()` call |
| Invalid credentials | Not Testable (live), Pass (code path) | `friendlyAuthError()` maps GoTrue's real `"Invalid login credentials"` string to `"The email or password is incorrect."` — correct mapping, unexercised against a real rejection |
| Sign out | Not Testable | `supabaseAuthProvider.signOut()` calls `supabase.auth.signOut()` and rethrows any error rather than swallowing it — correct shape, unexercised live |
| Session restoration after restart | Not Testable | `AuthProvider`'s `supabase.auth.getSession()` + `onAuthStateChange` wiring is correct by inspection (unchanged since Phase 1/2); the SQL-layer restart-equivalent for progression data specifically was verified (item 9) |
| Password-reset initiation | **Fixed in Phase 3B (code-level).** `app/auth/forgot-password.tsx` now exists, linked from `/auth/sign-in`, calling the existing `supabaseAuthProvider.resetPassword(email)`. Verified: `tsc` 0 errors, route renders and navigates correctly with 0 page errors (headless Chromium). Whether a real email is actually sent/received by a real project remains **Not Testable** without a live connection — see `docs/PHASE3B_REAL_SUPABASE_CLIENT_REPORT.md` §B |

## E. Item 6 detail — placement dashboard/Missions reflection

Verified at the SQL/data layer (§C.6). The UI-reflection half of this
requirement was already established as **Production Ready (Phase 2)** in
`docs/IMPLEMENTATION_GAP_REGISTER.md` §D
("Mission-unlock / adaptive-selection logic reads local storage, not
Supabase") — `app/missions.tsx`, `app/home.tsx`, and
`app/unit-progress.tsx` all read completed-mission/placement state via
`useMissionProgress()` and `supabaseMissionSelection.ts`, not local
AsyncStorage, unchanged in this phase. Confirming this renders correctly for
a real signed-in learner in a running app requires a live backend and is
**Not Testable** here.

## F. "Restart" transcript (item 9, abbreviated — full output in
`docs/PHASE3_TEST_ACCOUNT_MATRIX.md`)

```
-- fresh psql connection, no shared session state --
 id                                   | display_name | estimated_level | current_mission_sequence | total_xp | streak_days
 11111111-1111-1111-1111-111111111111 | Test User A  | A1               |                         3 |       95 |           0

 mission_id | completed | score | xp_earned | attempts
 001-es     | t         |    90 |        50 |        1
 002-es     | t         |    85 |        45 |        2

 current_streak | longest_streak | last_practice_date
               1 |               1 | 2026-07-30

 achievement_id
 first-conversation

 status    | result_level | starting_mission_sequence
 completed | A1            |                         1
```

## G. New finding — `learner_profiles.streak_days` is a dead column

Discovered during the restart check above (`streak_days` stayed `0` while
the real streak, `learner_stats.current_streak`, correctly showed `1`).
Confirmed via repo-wide grep: `completeMission()` never writes it (it only
computes a `streakDays` value for the achievement-evaluation snapshot, not
for persistence to `learner_profiles`), and no `.tsx` screen reads it. Not a
user-visible defect (nothing displays it), but it is dead schema/dead
mapping code (`src/services/profile/types.ts`'s `streak_days` → `streakDays`
mapping has no real data behind it). Logged in the gap register; not fixed
in this phase (schema/cleanup work is outside Phase 3's explicit scope).

## H. New finding — `.env` inlining and Metro cache (methodology note, not a product bug)

While setting up the failure-path test (item 11), an `expo export` run with
no `.env` file present at all still produced a bundle containing the
`.env.example` placeholder URL (`https://your-project.supabase.co`), traced
to a stale `/tmp/metro-cache` directory retaining an inlined value from an
earlier phase's build. Clearing the cache and supplying a real (deliberately
invalid, for this test) `.env` before re-exporting produced the correct,
freshly-inlined value. This is an artifact of this session's build cache,
not a code defect — noted here only so the item-11 methodology is fully
transparent and reproducible.

## I. Pass criteria checklist (as stated in the task)

| Criterion | Status |
|---|---|
| A real Supabase development project is reachable | **Fail** — environmentally blocked, see §A |
| Migrations apply successfully | **Pass** (SQL layer) |
| Signup and login work | **Not Testable** (live layer); code paths correct by inspection |
| Placement persists | **Pass** (SQL layer) |
| Missions 001 and 002 persist correctly | **Pass** (SQL layer) |
| XP, streaks, and achievement writes succeed | **Pass** (SQL layer) |
| Progress survives restart and logout/login | **Pass** (SQL-layer equivalent) |
| Two-user RLS isolation is verified | **Pass** (SQL layer) |
| Failure paths do not fake success | **Pass** |
| TypeScript and Expo export pass | **Pass** |

Phase 3's own stated first criterion ("a real Supabase development project
is reachable") is not met, for reasons entirely outside this codebase (the
audit environment's egress policy). Every criterion that does not require a
reachable live project is met, with real, reproducible evidence rather than
assumption.

## P. Exact list of what remains not fixed / not testable

1. **No real Supabase project has ever been connected**, across Phases 0–3.
   This is the single largest remaining gap. Closing it requires either (a)
   running this exact verification from an environment with outbound access
   to `*.supabase.co` (or a self-hosted Supabase reachable from this
   environment), or (b) granting this environment that access. All SQL/RLS
   logic has now been verified as correctly written; what's unverified is
   strictly the network/auth/client-library integration layer (GoTrue,
   PostgREST, `@supabase/supabase-js` against a real endpoint).
2. **Sign up, sign in, sign out, session restoration, email confirmation,
   and invalid-credential rejection** are all Not Testable live — correct by
   code inspection, unexercised against a real backend.
3. **Password-reset has no UI entry point** (§D) — service-layer support
   exists, unreachable from any screen. Small, scoped fix for a future pass;
   not attempted here as it is new UI work outside this phase's explicit
   scope.
4. **`learner_profiles.streak_days` is dead** (§G) — not user-visible, but
   worth cleaning up or removing in a future pass.
5. **iOS/Android on-device rendering** remains unverified in every phase
   including this one — no simulator/device in this environment; only
   bundling success is confirmed.
6. **The `npm run validate:*` script suite remains placeholder-only**,
   unchanged from Phase 0's finding — not addressed here as it was already
   correctly scoped out.

No AI, speech, subscription, push-notification, social-feature, curriculum,
or visual-design work was started, per this phase's explicit instructions.
