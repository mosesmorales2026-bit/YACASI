# YACASI Build Status

## Curriculum
Locked at 70 bilingual missions.

## Current release
1.0.0-handoff.1 — Final Founder Handoff

## Completed in Task 090
- executive founder handoff
- ownership matrix
- launch execution board
- founder next-action plan
- project closeout decision
- final artifact inventory
- handoff validation

## Phase 0 stabilization — complete
As of this pass, the project installs, type-checks, bundles, and launches to a
real screen. Full detail and command evidence: `docs/PHASE0_STABILIZATION_REPORT.md`.

- `npm install` succeeds with no flags (0 vulnerabilities blocking install; 25
  pre-existing transitive advisories remain, tracked as a Phase 1 item)
- `npx tsc --noEmit` returns 0 errors
- `npx expo export` succeeds for web, iOS, and Android
- Root layout mounts `AppProviders` (auth + accessibility); the app no longer
  crashes on screens that call `useAuth()`/`useAccessibility()`
- The two duplicate-route conflicts (`/conversation`, `/placement`) are resolved
- A real tab navigator now exists for Home/Dictionary/Practice/Review
- Verified by rendering the exported web bundle in headless Chromium: welcome
  screen, sign-in, dashboard/tabs, placement, relocated AI-conversation screen,
  and missions hub all render with zero page errors
- **Not verified in this environment:** on-device iOS/Android rendering — no
  simulator or device is available here; only bundling success was confirmed
  for those two platforms

## Phase 1 core user journey — complete (code-level), not yet backend-verified
Traced and repaired the full learner journey: launch, create account, login,
onboarding, placement, start Mission 001, complete Mission 001, save progress,
reopen app, confirm persistence. Full detail and per-step results:
`docs/PHASE1_USER_JOURNEY_REPORT.md`.

- Fixed: account creation and the onboarding/mission-launch flow were
  completely disconnected — sign-up/sign-in dead-ended at the marketing
  welcome screen instead of the app, and nothing in onboarding ever created
  or used an account. Now: reopening the app as a signed-in learner goes
  straight to the dashboard; starting Mission 001 or placement while
  unauthenticated redirects into sign-up with onboarding choices preserved
  and returns the learner to where they were headed.
- Fixed: `completeMission()` — the real, schema-correct, Supabase-backed
  progress function — had zero callers anywhere in the app. No mission
  completion, ever, reached the backend. Now wired into Mission 001's
  completion point specifically (missions 2–70 still need the same fix,
  tracked as a High-priority remaining item, out of this pass's scope).
- Re-verified clean: `npm install`, `npx tsc --noEmit` (0 errors), and
  `npx expo export` (web/iOS/Android) all still pass after these changes.
- **Not verified: any actual write against a live Supabase backend.** No
  Supabase project or local Supabase instance is available in this
  environment (Docker daemon not running). Every step involving a real
  network call was exercised up to that boundary — a live signup/login
  attempt against placeholder credentials correctly fails with a friendly
  error rather than crashing — but no account, placement session, or
  mission-completion row has actually been created and confirmed to persist.
  Setup instructions to complete this verification are in
  `docs/PHASE1_USER_JOURNEY_REPORT.md` §D.

## Phase 2 Supabase progression integration — complete (code-level), not yet backend-verified
Made Supabase the authoritative source for signed-in learner progression
across all 70 missions, not just Mission 001. Full detail and per-check
results: `docs/PHASE2_SUPABASE_PROGRESSION_REPORT.md`.

- Fixed: `completeMission()` now has 5 callers across all 4 mission-launch
  screens (Mission 001, 002, 003, and the shared engine covering 004–070)
  through one new shared hook (`useMissionCompletion`), instead of Mission
  001 being the only wired mission.
- Fixed: the Missions screen, Home screen, and Unit Progress screen now read
  completed-mission state from Supabase instead of an anonymous local
  AsyncStorage profile — placement's result now visibly affects the
  "recommended for you" mission for the first time.
- Found and fixed a critical, previously-undetectable schema bug: the
  `achievement_unlocks` table had row-level security enabled with no INSERT
  policy anywhere across 18 migrations, which would have broken every
  learner's very first mission completion (new migration 019).
- Found and fixed a real React Rules-of-Hooks violation in the screen that
  handles 67 of the 70 missions, plus a `missionUnits` gap that left half
  the curriculum (missions 036–070) without a UI entry point regardless of
  any other fix.
- Re-verified clean: `npm install`, `npx tsc --noEmit` (0 errors), and
  `npx expo export` (web/iOS/Android) all still pass; interactively drove a
  full mission conversation to actual completion and confirmed the failure
  path (no backend available) shows a real error and retry control rather
  than faking success.
- **Not verified: any actual write against a live Supabase backend** — same
  constraint as Phase 0 and Phase 1, no Supabase project has ever been
  connected in this codebase. Setup steps to close this gap are in
  `docs/PHASE2_SUPABASE_PROGRESSION_REPORT.md` §J.

## Phase 3 live-Supabase E2E verification — complete, code-level only (environment-blocked)
Attempted to run the full authenticated-learner journey against a real
Supabase development project. Both routes to a live project (local
Docker-based Supabase, and hosted Supabase) are blocked by this audit
environment's outbound egress policy — confirmed with exact proxy-failure
evidence, not assumed. Per explicit user direction, proceeded code-level
only: applied all 19 real migrations unmodified against a real (non-Docker)
PostgreSQL 16 instance with a minimal `auth` schema stand-in, and verified
RLS/account isolation, mission-completion idempotency, XP/streak/achievement
correctness, and progression persistence directly at the SQL layer using
the app's exact upsert/query shapes. Full detail, exact evidence, and every
requirement marked Pass/Fail/Not Testable:
`docs/PHASE3_LIVE_SUPABASE_E2E_REPORT.md`,
`docs/PHASE3_TEST_ACCOUNT_MATRIX.md`, `docs/PHASE3_RLS_VERIFICATION.md`.

- Two isolated test accounts created and driven through placement → Mission
  001 → Mission 002, with duplicate-submission idempotency proven (no
  duplicate rows, no XP/streak/achievement inflation) and progress proven to
  survive a full "restart" (fresh database connection with no shared
  session state).
- RLS isolation verified both directions plus unauthenticated access, using
  Postgres role/GUC simulation of exactly what PostgREST does per-request;
  migration 019's `achievement_unlocks` INSERT-policy fix (found in Phase 2)
  was reproduced with a definitive before/after test.
- Failure-path behavior verified against a genuinely invalid, unreachable
  endpoint (not a placeholder or assumption): a real sign-up attempt through
  headless Chromium shows a friendly "Unable to connect" error with the form
  still available for retry — no fake success, no crash.
- Added a real automated test suite for the first time in this codebase:
  Jest, 6 suites / 33 tests, covering mission-completion idempotency,
  progression reads, unit-unlock calculation, and authentication-required
  behavior. Added a checked-in, reproducible SQL test harness
  (`supabase/tests/`) that also runs unmodified against a real Supabase
  project's Postgres connection once one is reachable.
- Secrets audit re-confirmed clean: `.env.example` has only variable names,
  `.gitignore` excludes `.env`/`.env.local`, no service-role key usage
  anywhere in `src/`/`app/` (only in the server-side Edge Function, the
  correct location).
- Re-verified clean: `npm install`, `npx tsc --noEmit` (0 errors), and
  `npx expo export` (web/iOS/Android) all still pass; Playwright cold-start
  regression re-run (13 routes, 0 page errors).
- **New finding:** `learner_profiles.streak_days` is dead — written nowhere,
  read nowhere; the real streak lives in `learner_stats`.
- **New finding:** password-reset is implemented in the auth service layer
  but has no UI entry point anywhere in `app/`.
- **Still not verified: any actual write against a live Supabase backend.**
  This is now the single largest remaining gap across all four phases —
  everything SQL/RLS-layer-verifiable has been verified; what remains is
  strictly the network/auth/client-library integration layer (GoTrue,
  PostgREST, `@supabase/supabase-js`), which requires an environment with
  outbound access to a real Supabase project.

## Phase 3B real-Supabase client verification — blocked before it could start; one fix landed
A follow-up attempt to run Phase 3 against a real Supabase project, this
time supposedly from a session running locally on the user's own machine
with real network access and a real local `.env`. Environment verification
(this phase's own required first step) found that the session was in fact
still the same remote, cloud-hosted container as Phase 3 — confirmed via
hostname, container-id environment variables, and the same egress-proxy
documentation present in Phase 3 — which cannot reach Supabase regardless
of what network the user's own machine is on. No `.env` file and neither
required environment variable were present in the container. Per the
phase's own instructions, live verification was not attempted (and not
faked) once this was confirmed. Full detail:
`docs/PHASE3B_REAL_SUPABASE_CLIENT_REPORT.md`.

- **Phase 3B does not pass.** No real application communication with a real
  Supabase project occurred, and two-user RLS isolation was not verified
  live — the phase's own explicit pass criteria.
- One genuinely network-independent fix from Phase 3's findings was
  completed and verified: `app/auth/forgot-password.tsx` now exists,
  linked from `/auth/sign-in`, wired to the already-existing
  `supabaseAuthProvider.resetPassword()`. Re-verified clean: `tsc
  --noEmit` (0 errors), `npx jest` (33/33), `npx expo export` (web), and a
  14-route Playwright regression (0 page errors, including the new route).
- Everything else Phase 3B asked for (live migration apply, real auth
  responses, live placement/mission/persistence/RLS/failure-path
  verification against a real project, Android/iOS launch) is **Not
  Testable** from this container and remains open.
- Branch: `claude/yacasi-phase3b-real-supabase`, built on top of Phase 3's
  `claude/yacasi-technical-audit-mxkg8g`.

## Current decision
Architecture, planning, Phase 0 build stabilization, Phase 1 core-journey
wiring, Phase 2 Supabase progression integration, and Phase 3 SQL-layer/RLS
verification are complete. The schema, triggers, RLS policies, and app-level
upsert logic have all been proven correct against real Postgres, and the
one code-level gap Phase 3 found (missing password-reset UI) is now closed.
None of this has ever been executed against a live Supabase project's
GoTrue/PostgREST/client-SDK stack — that remains the single largest open
gap, blocked by this remote container's network policy, not by any known
code defect, and a second attempt (Phase 3B) to close it from what was
believed to be a local session found that session was still this same
remote container. Production implementation (real AI/speech/billing
integration, remote push, offline sync transport, native on-device
verification) and everything after it — testing, deployment, store
submission, and launch — remain incomplete.

## Next phase
Re-run `docs/PHASE3_LIVE_SUPABASE_E2E_REPORT.md`'s checklist — or the fuller
`docs/PHASE3B_REAL_SUPABASE_CLIENT_REPORT.md` checklist — from a session
verified to actually be local (not just believed to be): confirm hostname/
OS/environment variables do not show a remote-container signature before
trusting network reachability. That session needs outbound access to a real
Supabase project and the real project's `EXPO_PUBLIC_SUPABASE_URL`/
`EXPO_PUBLIC_SUPABASE_ANON_KEY` in its local `.env`. The `supabase/tests/`
SQL harness and the Jest suite are both already written and reusable for
that pass; the forgot-password UI fix is already merged and does not need
to be redone. Then continue with the unresolved production epics identified
in `docs/IMPLEMENTATION_GAP_REGISTER.md` and
`docs/RECOMMENDED_BUILD_STRATEGY.md`. Do not begin AI, speech, billing, or
design work until the live-backend verification milestone passes.
