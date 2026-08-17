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

## Phase 3B real-Supabase client verification — complete, live-verified (PASS)
A first attempt to run Phase 3 against a real Supabase project turned out
to still be running in the same remote, cloud-hosted container as Phase 3
(confirmed via hostname/container-id environment variables), which cannot
reach Supabase regardless of what network the user's own machine is on;
that pass completed one network-independent fix
(`app/auth/forgot-password.tsx`) and stopped there, honestly, without
faking the rest. A second, genuinely local session (Windows, working
directory under `C:\`, no `CLAUDE_CODE_REMOTE*` variables — verified before
any work began) then completed the full live pass against the real
"YACASI Development" Supabase project (`mczdelsfnauwtafkflgz`). Full
detail and evidence: `docs/PHASE3B_REAL_SUPABASE_CLIENT_REPORT.md` §H.

- **Phase 3B passes.** All 19 migrations applied to the real project and
  confirmed (`supabase migration list`, plus live REST queries against
  previously-missing tables). Two real, disposable test accounts created
  and email-confirmed via the real GoTrue API. Live auth verified: sign-in,
  invalid-password rejection, sign-out (with refresh-token revocation
  confirmed), session restore via refresh token, and password-reset
  initiation (code path confirmed; live delivery hit Supabase's own email
  rate limit, not a defect). Live database writes/reads verified for
  placement sessions and mission progress, including a real DB trigger
  correctly syncing `learner_profiles.total_xp`. Full restart/re-login
  persistence cycle verified. **Two-user RLS isolation verified live** with
  two real authenticated sessions — the phase's own explicit pass
  criterion — including confirming a blocked cross-user write left the
  target row provably unchanged, and anonymous read/write both correctly
  rejected by real Postgres RLS policies.
- **Real, unrelated-to-code defect found and fixed:** the Supabase
  project's own Auth **Site URL** was pointing at a leftover "Rheon" URL
  (an unrelated app), causing confirmation emails to redirect to the wrong
  destination. An exhaustive repo search confirmed zero Rheon references,
  zero `emailRedirectTo`/`redirectTo` usage anywhere in the YACASI
  codebase — the app never sets a redirect URL, so this was purely
  Supabase dashboard configuration, not a code defect. The user corrected
  it directly (Site URL `http://localhost:8081`, redirect URLs
  `http://localhost:8081/**` and `yacasi://`); no code change was needed.
- Regression re-confirmed on this session: `tsc --noEmit` (0 errors),
  `npx jest` (6 suites / 33 tests), `npx expo export --platform web`
  (succeeds).
- Android/iOS platform launch remain **Not Testable** — no Android SDK/
  emulator installed on this machine, and iOS builds/simulators require
  macOS (this is Windows).
- Branch: `claude/yacasi-phase3b-real-supabase`, built on top of Phase 3's
  `claude/yacasi-technical-audit-mxkg8g`.

## Phase 4A cross-device web/PWA core journey — complete (web/PWA/native scope); live items Not Testable (environment-blocked)
Verified and hardened the web/PWA experience without abandoning native.
Full detail and evidence: `docs/PHASE4A_CROSS_DEVICE_WEB_PWA_REPORT.md`.

- Responsive layout audited across 6 viewport sizes (360px–1920px) × 10
  core-journey routes: 0 horizontal overflow, 0 page errors, once Supabase
  env vars are configured (see next finding for why that caveat matters).
- Added real PWA support: on-brand icon set (generated from the app's own
  existing theme tokens, not a new design), `public/manifest.webmanifest`,
  and `app/+html.tsx` (manifest link, favicon, theme-color, Apple-specific
  meta tags). Verified end-to-end (manifest + all tags present, 70+ routes
  prerender with 0 crashes) using temporary placeholder credentials, never
  committed. Left disabled by default (`web.output` unset) because it
  requires real Supabase credentials at every web export's build time —
  documented exactly how and when to flip it on.
- **Fixed a real bug:** the Supabase client crashed under Node-based static
  prerendering (`window is not defined`) regardless of credential validity.
  Fixed with a `window`-gated storage adapter, provably a no-op for real
  browser and native runtime.
- **Found (High priority), then fixed in a continuation pass:** with zero
  Supabase env vars configured, the exported web app used to throw an
  uncaught exception on *every* route at runtime — a blank crashed page,
  not a graceful error. Fixed: `src/config/env.ts` no longer throws on
  import; a new `ConfigurationGate` component wraps the app root and shows
  a themed "isn't available right now" screen instead of ever mounting
  auth/Supabase-dependent code when unconfigured. Verified with and
  without env vars present; 8 new tests added
  (`src/config/__tests__/env.test.ts`); native and the responsive suite
  re-confirmed unaffected. See the continuation section of
  `docs/PHASE4A_CROSS_DEVICE_WEB_PWA_REPORT.md` §4a.
- Multi-device continuity confirmed architecturally (all core progression
  is Supabase-backed with zero local-storage fallback for authenticated
  users) but not live-tested — needs a reachable project. Exact steps for
  real two-device verification are in the Phase 4A report §5.
- Documented (not deployed) the Vercel hosting path: build command, output
  directory, required build-time env vars, and SPA-fallback config.
- Native regression re-confirmed clean: `expo export --platform ios` and
  `--platform android` both succeed, `app.config.ts`'s `ios`/`android`
  sections are untouched (diff-verified).
- Re-verified clean: `npm install`, `npx tsc --noEmit` (0 errors), `npx
  jest` (7 suites / 41 tests, up from 6/33 after the fix above).
- **Live Supabase journey, real second-device test: Not Testable** — this
  session's container still has no `.env` and no network reachability to
  `*.supabase.co` (same root cause as Phase 3/3B). A continuation attempt,
  believed to be from the local Windows session that completed Phase 3B,
  turned out — checked the same way, same result — to still be this same
  remote container; being on a local network doesn't change what this
  particular chat session can reach.
- New minor findings logged: the three auth screens render unthemed
  (white background) while the rest of the app is dark-themed; forms lack
  `KeyboardAvoidingView`.

## Current decision
Architecture, planning, Phase 0 build stabilization, Phase 1 core-journey
wiring, Phase 2 Supabase progression integration, Phase 3 SQL-layer/RLS
verification, Phase 3B live-Supabase verification, and Phase 4A cross-device
web/PWA hardening are all complete. The schema, triggers, RLS policies, and
app-level upsert logic have been proven correct at the SQL layer (Phase 3)
and live (Phase 3B); the web build is now responsive across phone/tablet/
laptop/desktop, has real (if not-yet-enabled-by-default) PWA installability,
native export remains unaffected, and the one serious defect Phase 4A
surfaced (blank crash with no Supabase env vars) is now fixed and tested,
not just documented. Production implementation (real AI/speech/billing
integration, remote push, offline sync transport, native on-device
verification) and everything after it — testing, deployment, store
submission, and launch — remain incomplete.

## Next phase
Everything achievable without a genuinely local, network-connected session
is done. What's left needs that exact kind of session (the one that
completed Phase 3B) run directly on the target machine, verified as local
before trusting it (hostname/OS/absence of `CLAUDE_CODE_REMOTE*` env vars —
this has now been asked for and turned out to still be the remote container
twice): (1) decide whether to enable the tested-and-working static PWA path
against real build-time credentials; (2) run Phase 4A's live Supabase
journey (sign-in, placement, missions, XP, streak, achievements,
persistence) against the real web build, not just native; (3) capture real
two-device continuity evidence per the Phase 4A report §5's exact steps.
Two follow-ups from Phase 3B still open: Android/iOS platform launch
remains unverified (no Android SDK/emulator, no macOS for iOS);
password-reset live email delivery should be re-confirmed once Supabase's
email rate limit has cleared. Then proceed
to the unresolved production epics in `docs/IMPLEMENTATION_GAP_REGISTER.md`
and `docs/RECOMMENDED_BUILD_STRATEGY.md`. Do not begin AI, speech, billing,
or design work — and do not begin Phase 4B — until explicitly instructed.
