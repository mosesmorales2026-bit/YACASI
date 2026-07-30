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

## Current decision
Architecture, planning, Phase 0 build stabilization, Phase 1 core-journey
wiring, and Phase 2 Supabase progression integration are complete at the
code level. None of it has ever been executed against a real backend.
Production implementation (real AI/speech/billing integration, remote push,
offline sync transport, native on-device verification, live-backend
verification) and everything after it — testing, deployment, store
submission, and launch — remain incomplete.

## Next phase
Run the full journey (Phase 1 + Phase 2) against a real Supabase project
(setup steps in `docs/PHASE2_SUPABASE_PROGRESSION_REPORT.md` §J) to confirm
it works end-to-end, not just at the code level — this is now the single
largest remaining gap across all three phases. Then continue with the
unresolved production epics identified in
`docs/IMPLEMENTATION_GAP_REGISTER.md` and `docs/RECOMMENDED_BUILD_STRATEGY.md`.
Do not begin another speculative feature-planning sequence until the internal
production milestone passes.
