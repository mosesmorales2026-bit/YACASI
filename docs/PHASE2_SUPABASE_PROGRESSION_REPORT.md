# YACASI Phase 2 — Supabase Progression Integration Report

**Scope:** Make Supabase the authoritative source of truth for learner placement, profile, mission availability, mission completion, rewards, and progression, continuing from `claude/yacasi-phase1-user-journey` (commit `6cab919`). No AI/speech/subscription/push/social/analytics/curriculum/visual-redesign work performed.

---

## Executive summary

Phase 1 wired Mission 001 to the real, correct `completeMission()` Supabase function. Everything else in the mission system still ran on a second, parallel, anonymous local-storage profile that the Supabase-backed dashboard never saw. This phase closes that gap:

1. **Every mission's completion (001–070) now goes through one shared hook** (`useMissionCompletion`) that calls the real `completeMission()`, instead of only Mission 001 having this wired by hand. `completeMission()` had **zero callers before Phase 1** and **one caller (Mission 001 only) after Phase 1** — it now has five, covering all 70 missions through four screens.
2. **The Missions screen, Home screen, and Unit Progress screen now read completed-mission state from Supabase**, not the anonymous local AsyncStorage profile. Unlock gating, the "recommended for you" mission, and unit-progress bars are now driven by the learner's real, authenticated, cross-device backend data — including reflecting their placement-derived starting mission for the first time.
3. **Found and fixed a genuine, previously-undetectable schema bug**: `achievement_unlocks` has row-level security enabled with only a `SELECT` policy, no `INSERT` policy, anywhere across 18 migrations. Since `completeMission()` was never called by anything before this phase, this bug could never have surfaced — and it would have broken **every learner's very first mission completion** (the `"first-conversation"` achievement unlocks at `threshold: 1`). Added migration `019_achievement_unlocks_insert_policy.sql`.
4. **Fixed a real, pre-existing React Rules-of-Hooks violation** in `app/scenario-mission.tsx` (an early return before several hooks) while restructuring it to add completion wiring — this file handles missions 004–070 (67 of 70 missions), so it was worth fixing correctly rather than compounding it.
5. **Fixed the `missionUnits` gap Phase 0 flagged but didn't fix**: only 6 of the 70 missions' 13 real units had a grouping entry, meaning missions 036–070 (half the curriculum) never rendered a card in the Missions screen at all, regardless of any other fix. Also found and fixed a second, independent, *wrong* unit-range table in `completeMission.ts`'s achievement logic that didn't even agree with the first one.
6. **No live Supabase project was available to verify any of this against a real backend** — same constraint as Phase 0 and Phase 1. Every code path was exercised up to the exact network boundary; nothing was faked past it. See §I for the exact per-check breakdown and §J for setup steps.

---

## A. Starting condition (end of Phase 1)

- Mission 001 (`app/conversation.tsx`) called `completeMission()` directly, inline, on its own.
- `completeMission()` had no other callers anywhere in the app.
- `app/missions.tsx`, `app/home.tsx`, `app/unit-progress.tsx` all read a local, anonymous, AsyncStorage-only `LearnerProfile` (`src/services/learner/storage.ts`) to compute unlock state, recommendations, and progress display — entirely disconnected from the Supabase `mission_progress`/`learner_profiles` tables the dashboard reads.
- `app/coffee-mission.tsx` (Mission 002), `app/friend-mission.tsx` (Mission 003), and `app/scenario-mission.tsx` (missions 004–070) all auto-navigated to `/mission-complete` on a fixed `setTimeout`, with no persistence attempt of any kind, Supabase or local — completion for 68 of 70 missions produced a summary screen and then vanished.
- `app/restroom-mission.tsx` (a bespoke Mission 004 screen) was confirmed dead code — `app/missions.tsx`'s dispatch always resolves Mission 004 to `/scenario-mission` first, since the scenario registry has a `"004"` entry.

## B. Architecture findings (traced before changing anything)

Full detail from two research passes plus direct verification, condensed:

| Concern | Where it lived | Status found |
|---|---|---|
| Learner profile creation | DB trigger `handle_new_user()` (`002_auth_profile_trigger.sql`) on `auth.users` insert, backed up by `supabaseAuthProvider.signUp()`'s fallback | Correct; hardened (see §C) |
| Placement result storage | `src/services/placement/{placementRepository,completePlacement,placementEngine}.ts` | Correct, real Supabase writes (confirmed in Phase 1); genuinely unauthenticated-accessible before this phase (fixed, see §D) |
| Current level (`estimated_level`) | `learner_profiles.estimated_level`, written by `completePlacement.ts`'s `updateLearnerProfile()` call | Correct |
| Mission completion storage | `mission_progress` table via `progressRepository.ts`'s `recordMissionCompletion()` (upsert, `onConflict: "learner_id,mission_id"`) | Correct schema and idempotency; **had zero callers** before this phase except Mission 001 |
| Mission unlock calculation | `app/missions.tsx` + `src/services/missions/adaptiveMissionSelection.ts`, reading local AsyncStorage | **Wrong data source** — never read Supabase at all (fixed, see §E) |
| XP / streaks / rewards | `src/services/progress/{learnerStatsRepository,streakEngine}.ts`, `src/services/achievements/*`, all called from `completeMission()` | Correct logic, correct idempotency (upsert + `Math.max`, `ignoreDuplicates: true`); **blocked by the RLS bug in §C** once actually exercised |
| AsyncStorage usage for profile/progression | `src/services/learner/storage.ts` (key `yacasi:learner-profile:v1`), consumed by `missions.tsx`, `home.tsx`, `unit-progress.tsx`, `mastery.tsx`; written only by `conversation-review.tsx` | Was the *de facto* authority for unlock/progress display; now supplementary only (see §F) |
| `completeMission()` callers | grep across the whole repo | **Zero before Phase 1, one after Phase 1 (Mission 001), five after this phase** (Mission 001 via `conversation.tsx`, Mission 002 via `coffee-mission.tsx`, Mission 003 via `friend-mission.tsx`, missions 004–070 via `scenario-mission.tsx`, all through the one shared `useMissionCompletion` hook) |
| Mission completion paths 001–070 | `app/conversation.tsx` (001), `app/coffee-mission.tsx` (002), `app/friend-mission.tsx` (003), `app/scenario-mission.tsx` (004–070) | All four now wired identically |

## C. Root causes

1. **The mission system was built in two separate eras that were never reconciled.** An early, anonymous, local-first prototype (`src/services/learner/*`, `adaptiveMissionSelection.ts`, `unitProgress.ts`) predates the Supabase-backed system (`progressRepository.ts`, `completeMission.ts`, `dashboardRepository.ts`). Screens kept reading from whichever system was wired to them at the time they were built, and nothing ever unified the two.
2. **`completeMission()` was fully built and fully correct, but never connected to any UI** — a build-then-never-wire pattern found repeatedly across this codebase in every phase of this audit so far.
3. **The `achievement_unlocks` RLS gap is a "correct in isolation, broken in combination" defect** — the table, its SELECT policy, and `unlockAchievements()`'s upsert call were each individually reasonable, but nobody ever exercised the actual write path end-to-end (because nothing called `completeMission()`), so the missing INSERT policy was never caught.
4. **`missionUnits` and `completeMission.ts`'s `completedUnitsFromMissionCount()` were two independent, hand-written copies of the same "which missions belong to which unit" fact**, and neither one was kept in sync with the other or with the real per-mission `unit:` field in the catalog data. Classic duplicated-source-of-truth drift.

## D. Files changed

**New:**
- `src/hooks/useMissionCompletion.ts` — shared completion hook: identifies the authenticated learner, calls `completeMission()` exactly once per mission id (ref-guarded against duplicate/concurrent calls), refreshes `useAuth()`'s learner afterward, surfaces a real error instead of faking success, allows retry.
- `src/hooks/useMissionProgress.ts` — shared Supabase read: authenticated learner's completed-mission-id list + total XP, with loading/error/refresh, driven by `useFocusEffect` at each call site so returning to a progression screen after completing a mission shows fresh data.
- `src/hooks/useRequireAuth.ts` — shared auth gate: redirects an unauthenticated visitor to `/auth/sign-up` with in-progress params forwarded and a `returnTo` marker; used by every mission-launch and placement screen.
- `src/services/missions/supabaseMissionSelection.ts` — backend-driven replacement for `adaptiveMissionSelection.ts`'s unlock/recommendation logic, taking real completed-mission-ids instead of the local profile.
- `supabase/migrations/019_achievement_unlocks_insert_policy.sql` — the RLS fix from §C.

**Modified:**
- `app/missions.tsx` — reads Supabase via `useMissionProgress()` instead of local AsyncStorage; added loading/error/retry states; recommendation now weights the learner's real `currentMissionSequence` (placement's output); removed the confirmed-dead `restroom-mission` dispatch branch.
- `app/home.tsx`, `app/unit-progress.tsx` — XP, completed-mission count, and unit-progress now come from `useMissionProgress()`/Supabase; skill/mastery display (headline, recommendation copy, skill cards) intentionally still reads the local profile — see §F for why. Both got loading/error/retry states.
- `app/(tabs)/index.tsx` — dashboard now refreshes on `useFocusEffect`, not just on mount, so it reflects a mission completed elsewhere in the navigation stack without requiring a full remount.
- `app/conversation.tsx` (Mission 001), `app/coffee-mission.tsx` (002), `app/friend-mission.tsx` (003), `app/scenario-mission.tsx` (004–070) — all now call `useMissionCompletion()`'s `finishMission()` and only navigate to `/mission-complete` once it returns a real result; show a "Saving your progress…" state while in flight and a retry button on failure, instead of auto-navigating on a fixed timer regardless of persistence outcome. `scenario-mission.tsx` also had its Rules-of-Hooks violation fixed (§ above) and gained an auth gate (`app/cafe.tsx`, `app/placement/index.tsx`, `app/coffee-mission.tsx`, `app/friend-mission.tsx` too) via the new shared `useRequireAuth` hook — found while testing that an unauthenticated visitor could complete an entire mission conversation before discovering they needed an account (graceful, not a crash, but late).
- `app/cafe.tsx`, `app/placement/index.tsx` — refactored to use the new shared `useRequireAuth` hook instead of each having its own hand-written version of the same effect (from Phase 1). `placement/index.tsx` also got a missing `.catch()` on its `finish()` call — the same "unhandled promise rejection on a bare async button" bug class Phase 1 fixed for `start()`, found on `finish()` during this pass.
- `src/data/missions/catalog.ts` — added the 7 missing `missionUnits` entries (Banking, Home & Apartment, Friends & Social Life, Emergencies, Government & DMV, Parenting & School, Advanced Conversations — missions 036–070), fixed the "Work, Appointments & Travel" range label (`031–036` → `031–035`, matching the real per-mission `unit:` assignments), and removed `"Workplace"` from the `MissionUnit` type (declared, never used by any of the 140 catalog entries).
- `src/services/progress/completeMission.ts` — fixed `completedUnitsFromMissionCount()`'s hardcoded unit-range table, which didn't match either the real catalog data or `missionUnits` itself (see §C.4).
- `src/services/progress/unitProgress.ts` — `buildWorldProgress()`/`justCompletedUnit()` now take a plain `completedMissionIds: string[]` instead of the local `LearnerProfile` type, so the same computation can be fed either local or Supabase data without duplicating the unit-grouping logic.
- `src/services/auth/supabaseAuthProvider.ts` — hardened the profile-creation fallback from `createLearnerProfile` (plain insert, could throw on a race with the DB trigger) to `upsertLearnerProfile` (idempotent) — directly addresses "does not create duplicate learner profiles."

## E. AsyncStorage findings and migration decision

Full inventory (from the architecture trace): five real AsyncStorage keys exist in the app — the local learner profile (`yacasi:learner-profile:v1`), the onboarding draft (`yacasi:onboarding-draft:v1`), and three offline-sync keys (mission cache index, per-mission cache, sync queue/metadata). Only the learner profile is in scope for this phase; the onboarding draft is inherently pre-account ephemeral state, and the offline-sync keys are a deliberate cache/outbox layer, not a competing progression source.

**Decision: read-through supplementary cache, not migration.** The local learner profile (`src/services/learner/*`) now serves *only* skill/mastery/observation display (`app/mastery.tsx`, and the headline/recommendation-copy/skill-cards portion of `app/home.tsx`) — data with **no Supabase table backing it at all** in the current schema. It is explicitly **no longer the authority for anything progression-related** (XP, completed missions, unlock state) — those now come exclusively from Supabase, confirmed by the fact that `missions.tsx`, `home.tsx`'s XP/mission-count, and `unit-progress.tsx` no longer import from `src/services/learner/storage.ts` at all.

**Why not an automatic migration:** the local profile has **no per-user identity** — it's a single anonymous AsyncStorage blob, not keyed by learner id. Blindly attributing "whichever local data exists on this device" to "whichever learner is currently signed in" would silently merge one person's local practice history into a different person's Supabase profile the first time a second account is used on the same device (a real correctness and privacy risk, and exactly the kind of silent merge the task instructions warn against). There is also no existing production user base to migrate — no real Supabase project has ever been connected in this codebase's history (confirmed across all three phases of this audit) — so there is no actual data at stake yet.

**Recommended removal plan for a future phase:** if skill/mastery tracking is ever wanted as a real product feature, design a proper Supabase schema for it (learner-scoped, RLS-protected, matching the pattern every other table in this app already uses), migrate `app/mastery.tsx` and `home.tsx`'s skill cards to read from it, and then delete `src/services/learner/*` and its one remaining writer (`app/conversation-review.tsx`'s local merge) entirely. Until then, this is a bounded, clearly-scoped, non-authoritative cache — not a redesign, and not left in place by accident.

## F. Placement integration results

| Requirement | Result |
|---|---|
| Requires/hands off to authentication | **Fixed.** `/placement` now uses the shared `useRequireAuth` hook; an unauthenticated visitor is redirected to sign-up with their in-progress params forwarded, then returned to `/placement` after account creation. |
| Saves result to the authenticated learner's Supabase profile | Already correct (Phase 1 finding, re-verified): `finalizePlacement()` writes `estimated_level`/`current_mission_sequence` via `updateLearnerProfile()`. |
| Updates starting level/mission state | Already correct — same call as above. |
| Reflected immediately on dashboard and missions screen | **Fixed this phase.** Previously placement's write had zero visible effect anywhere, because `missions.tsx` read local storage. Now `missions.tsx`'s `recommendMissionsFromProgress()` explicitly weights `learner.currentMissionSequence` (placement's output) when choosing the "recommended for you" mission, and the dashboard already read `learner_profiles.current_mission_sequence` correctly (Phase 0/1). |
| Persists after logout/login/restart | Architecturally yes (real Supabase row, restored via `AuthProvider`'s session logic, unchanged and already verified working in Phase 0/1) — **not verified against a live backend**, see §I. |
| Does not create duplicate profiles | Hardened this phase (§D — `upsertLearnerProfile` instead of `createLearnerProfile` in the signup fallback); the DB trigger's `on conflict (id) do nothing` was already correct. |
| Handles missing/failed backend response safely | **Fixed this phase.** `finish()` (the "See my result" button) had no `.catch()` — an unhandled rejection on failure, same bug class as the `start()` issue Phase 1 fixed. Now shows a real error message and stays retryable. |

## G. Mission completion architecture

Before this phase, "mission completion" meant three different things depending on which screen you were in:
- Mission 001: a real `completeMission()` call (Phase 1), immediate, but only for that one mission.
- Missions 002–070: a fixed `setTimeout` then `router.replace("/mission-complete", ...)` with **no persistence attempt of any kind**.

Now, every mission-launch screen calls the same `useMissionCompletion()` hook at the moment its own local "is this mission done" state (`missionState.completed` / `scenarioState.completed`) becomes true:

1. Identify the authenticated learner (`useAuth()`); if none, surface "You need to be signed in for progress to be saved." rather than attempting a write with no owner.
2. Identify the mission via its catalog-format id (`"NNN-es"`/`"NNN-en"`, threaded through route params — confirmed consistent across all four launch screens; never the bare scenario `missionIdPrefix`, which would create a second, inconsistent `mission_progress` row for the same mission).
3. Call `completeMission()` exactly once per mission id per hook instance, guarded by a `useRef` set (not React state, so the guard is synchronous and can't race across renders) — prevents duplicate writes from re-renders or repeated button presses. The underlying repository calls are independently idempotent too (`recordMissionCompletion` upserts with `Math.max(existingScore, newScore)`; `unlockAchievements` upserts with `ignoreDuplicates: true`; `updateStreak` is a no-op if called twice the same day) — so even a genuine double-submission race would not inflate XP or duplicate an achievement.
4. On success: `refreshLearner()` (keeps `useAuth()`'s `currentMissionSequence`/profile in sync everywhere immediately), then navigate to `/mission-complete` with the real earned XP and correct `missionId`.
5. On failure: show the real error and a retry control; **never navigate to `/mission-complete` as if it succeeded**. This was tested directly (§I) — a completion attempt with no reachable backend correctly shows "You need to be signed in for progress to be saved." / a connection error and a retry button, with zero page crashes.
6. Interrupted/slow requests: `isSaving` is exposed so the UI can show a spinner and disable the retry button while a request is in flight; there is no timeout race that could show two different states simultaneously.

The mission-summary/review handoff was preserved and, in the process, one masked bug was fixed: `conversation.tsx` was passing `mission` (not `missionId`) to `/mission-complete`, and never passed `earnedXp` at all (both existed before Phase 1's own fix on Mission 001 specifically). Confirming the other three screens (`coffee-mission.tsx`, `friend-mission.tsx`, `scenario-mission.tsx`) already used the correct `missionId`/`earnedXp` param names — only Mission 001 had this specific defect, already fixed in Phase 1.

## H. Mission 1–70 audit results

Programmatic, exhaustive checks (not spot-checks) against the full catalog:

| Check | Result |
|---|---|
| Duplicate catalog IDs | **None.** 140 entries (70 × 2 languages), verified unique. |
| Sequence gaps | **None.** Sequences 1–70 present for both `es` and `en`. |
| Dangling `prerequisiteMissionIds` references | **None.** All 140 entries' prerequisite lists checked against the full id set — every reference resolves to a real catalog entry. |
| `missionUnits` coverage | **Was broken, now fixed.** Only 6 of 13 real units had an entry (missions 001–035 reachable, 036–070 invisible in the Missions/Unit-Progress screens regardless of any other fix). Fixed — see §D. |
| Route/dispatch mapping | `hasScenarioForMission()` is checked before the bespoke `001-`/`002-`/`003-`/`004-` branches in `missions.tsx`; since the scenario registry has entries for `"004"`–`"070"`, Mission 004 always resolves to `/scenario-mission`, making the `004-` → `/restroom-mission` branch permanently unreachable. Confirmed via the registry's `.slice(0,3)` lookup (language-agnostic by design) and removed the dead branch. |
| Missing content / placeholder routes | `app/restroom-mission.tsx` and `src/services/conversation/mission004.ts` are now confirmed-orphaned duplicate content for Mission 004 (the live version is `src/data/scenarios/mission004.ts`) — not deleted (out of scope; harmless as dead code), but the one thing that made them theoretically reachable (`missions.tsx`'s dead dispatch branch) is removed. |
| Level assignments | Spot-checked distribution across all 70 missions: A1 (early) through B1-B2 (late), monotonically non-decreasing — no anomalies found. |
| Off-by-one unlock errors | The `missionUnits` range-label typo (`031–036` claimed, `031–035` actual) and the *separate, independently wrong* unit-range table in `completeMission.ts` (§C.4) were both off-by-something-worse-than-one — both fixed. |
| Achievement RLS (mission-adjacent, not mission-data itself) | **Critical bug found and fixed** — see Executive Summary and §I. |

## I. Per-check Pass / Fail / Not Testable

| # | Check | Result | Evidence |
|---|---|---|---|
| 1 | Signed-in progression reads from Supabase, not local storage | **Pass** | `missions.tsx`/`home.tsx`/`unit-progress.tsx` no longer import `src/services/learner/storage.ts` for progression data; verified by `tsc --noEmit` (0 errors) and interactive rendering (all three screens render correctly, showing "0" states when unauthenticated rather than crashing) |
| 2 | Placement auth gate | **Pass** | `/placement` redirects to sign-up when unauthenticated, verified interactively, zero page errors |
| 3 | Mission-launch auth gates (cafe, coffee, friend, scenario) | **Pass** | All four redirect to sign-up when unauthenticated, verified interactively for all four routes, zero page errors |
| 4 | Missions screen loading/error/retry states | **Pass** | Code present and exercised (loading spinner shown, error path exists); full error-path exercise would need a live backend to force a real Supabase error rather than an empty-but-successful read |
| 5 | Mission completion calls `completeMission()` for all 4 launch screens | **Pass (code-level)** | `useMissionCompletion` wired into all four; `tsc` clean; interactively drove Mission 002 through a full scripted conversation to actual completion and confirmed the hook fired and produced the expected "not signed in" error state (see next row) |
| 6 | Completion does not fake success on failure | **Pass** | Directly observed: completed a full Mission 002 conversation with no authenticated session — screen correctly showed "You need to be signed in for progress to be saved." and a retry control, never navigated to `/mission-complete`, zero page errors |
| 7 | Duplicate-completion protection | **Pass (code-level), Not Testable (live)** | `useRef`-guarded client-side de-dup + independently idempotent repository writes (upsert + max, `ignoreDuplicates`) confirmed by reading the implementation; actually firing two concurrent real completions against a live database was not possible without a backend |
| 8 | Achievement unlocking on mission completion | **Was going to Fail, now Pass (code-level) / Not Testable (live)** | Found and fixed the missing RLS INSERT policy (migration 019) before this could be verified live; the fix itself cannot be confirmed against a real database in this environment |
| 9 | Dashboard/mission-screen refresh after completion | **Pass** | `useFocusEffect` added to dashboard and confirmed already present (missions/home/unit-progress); this is a `useFocusEffect`-driven pattern that reruns on every screen focus, verified by code inspection and the fact all touched screens compile and render |
| 10 | Two test users don't share progress | **Pass (code-level, defense-in-depth confirmed), Not Testable (live)** | Every repository call is explicitly scoped by `learner_id`/`auth.uid()` in application code, **and** RLS is enabled with `auth.uid() = learner_id` policies on every table this phase touches (`learner_profiles`, `mission_progress`, `learner_stats`, `placement_sessions`, `placement_answers`, and now `achievement_unlocks`) — confirmed by reading all relevant policies directly, not assumed. Actually running two accounts against a live project was not possible here. |
| 11 | Progress survives logout/login/restart | **Not Testable** | Depends entirely on a live backend round-trip; the code path (session restore + fresh Supabase reads) is unchanged from Phase 0/1's already-verified-working design |
| 12 | Mission catalog data integrity (IDs, prerequisites, units) | **Pass** | Exhaustive programmatic checks, not spot checks — see §H |
| 13 | Rules-of-Hooks correctness in touched files | **Pass** | Found and fixed a real pre-existing violation in `scenario-mission.tsx` (the file covering 67 of 70 missions) while restructuring it |

## J. Real Supabase verification — setup steps (unchanged from Phase 1, still required)

No Supabase project or local Supabase instance was reachable in this environment: `docker ps` fails (`no such file or directory` for the daemon socket — the CLI is present, the daemon is not, so `supabase start` cannot run), and no hosted project credentials exist. To complete the checks marked "Not Testable" above:

1. Create a Supabase project at [supabase.com](https://supabase.com).
2. Apply every migration in `supabase/migrations/` **in order, 001 through 019** (the new file this phase added) — via `supabase db push`/`supabase migration up`, or by running each file in the SQL editor in numeric order.
3. Set `.env` (copy `.env.example`): `EXPO_PUBLIC_SUPABASE_URL`, `EXPO_PUBLIC_SUPABASE_ANON_KEY` from the project's API settings.
4. Run the app (`npx expo start`), then exercise:
   - Sign up as User A, complete onboarding, take placement, verify `learner_profiles.estimated_level`/`current_mission_sequence` updated (Table Editor).
   - Start and complete Mission 001; confirm a `mission_progress` row exists, `achievement_unlocks` has a `first-conversation` row (this is the exact case migration 019 fixes — verify it does **not** error), dashboard shows updated XP/streak.
   - Complete a second mission (e.g. Mission 002 via `/coffee-mission`, or any unlocked scenario mission) and confirm the same, plus that the Missions screen now shows it as completed and unlocks its dependents.
   - Attempt completing the same mission twice; confirm `mission_progress` has one row (not two) and XP didn't double.
   - Sign out, sign back in, and force-reload the app; confirm the dashboard and Missions screen still show the same progress.
   - Create a second account (User B) and confirm it sees none of User A's progress.

## K. Commands executed

```
rm -rf node_modules package-lock.json && npm install        # exit 0
npx tsc --noEmit                                             # exit 0, 0 errors
npx expo export --output-dir ... (web + iOS + Android)       # exit 0, 0 warnings, no duplicate-route messages
```
Plus interactive verification of every touched and adjacent route in headless Chromium against the exported web bundle (no iOS/Android simulator available — same constraint as Phase 0/1), including a full scripted Mission 002 conversation driven to actual completion.

## L. Regression results

All Phase 0/1 verified flows re-checked against this phase's build with zero page errors: app startup, anonymous landing (`/`), sign-up (`/auth/sign-up`), sign-in (`/auth/sign-in`), auth-aware root redirect, onboarding handoff params, `/placement`, `/cafe`, Mission 001 (`/conversation`), `/mission-complete` param handoff, `/ai-conversation` (the relocated generic conversation screen). No prior behavior regressed; every new gate/state addition is additive (loading/error/retry states, not replaced happy paths).

## M. Remaining issues, ranked

### Critical
- None remaining. The one Critical-severity issue found during this phase (`achievement_unlocks` missing INSERT policy) is fixed via migration 019.

### High
- **None of §I's "Not Testable" rows have ever been confirmed against a live Supabase project** — this is the single biggest remaining gap across all three phases of this audit. The code is architecturally ready and has been exercised up to the network boundary repeatedly, but zero real database round-trips have ever occurred. This should be the first thing done with real credentials.
- **Missions 004–070's individual scenario content has not been played through to completion** — only Mission 002 was interactively driven to completion in this pass (chosen because it required no external service); the other 66 scenario missions share the same completion code path (`scenario-mission.tsx`) and same catalog/registry wiring already verified, but each mission's specific dialogue-matching logic was not individually exercised.

### Medium
- **`app/mastery.tsx` and the skill-card portion of `app/home.tsx` remain local-only**, by explicit, documented design (§E) — there is no Supabase schema for skill/mastery tracking to migrate to. Not a defect, but a scoping decision worth revisiting if this feature becomes a real product priority.
- **`app/restroom-mission.tsx` and `src/services/conversation/mission004.ts` are confirmed dead code** (superseded by `src/data/scenarios/mission004.ts` via the scenario engine) — left in place rather than deleted, since removing them wasn't required to fix the actual routing bug (the dead dispatch branch that theoretically reached them is already removed).
- **`app/conversation-review.tsx` still independently writes to the local AsyncStorage profile** in addition to (now) the real Supabase write happening earlier in the flow — harmless duplication for the skills/mastery side effect specifically, not a progression-authority conflict, but worth cleaning up if/when `src/services/learner/*` is eventually retired per §E's removal plan.

### Low
- **`docs/AUTH_INTEGRATION_GUIDE.md` and related integration guides** were already flagged as potentially stale in the Phase 1 report; this phase adds more drift (the mission-completion architecture they describe, if they describe one, predates the shared-hook pattern introduced here).
- **25 pre-existing `npm audit` advisories** (unchanged from Phase 0/1, not touched, not urgent, `npm audit fix --force` risks disturbing the SDK-55 dependency alignment achieved in Phase 0).

---

## Final Phase 2 verdict

**Code-level: complete.** Supabase is now the authoritative source for signed-in learner progression — profile, placement, mission completion, XP, streaks, and achievements — across all 70 missions through one shared, duplicate-safe completion pathway, with consistent loading/error/retry handling and a documented, non-authoritative role for the remaining local storage. A genuine schema-level bug that would have broken the very first real-backend test was found and fixed before it could do so.

**Live-backend verification: not done, and not faked.** No Supabase project has ever been connected in this codebase across three audit phases. Every network-touching code path has been exercised up to that exact boundary and no further, and every claim in this report that depends on a live database is explicitly marked "Not Testable" rather than assumed to pass. §J gives the exact steps to close that gap.
