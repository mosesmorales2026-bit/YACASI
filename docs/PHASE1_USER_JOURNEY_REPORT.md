# YACASI Phase 1 — Core User Journey Report

**Scope:** Trace and repair the complete learner journey (launch → create account → login → onboarding → placement → first mission → completion → save progress → reopen app → confirm persistence) through actual code, not documentation claims. No AI, speech, subscription, push, social, analytics, curriculum, or visual-redesign work performed, per instruction.

**Method:** Full trace of every screen and service in the journey (one research pass covering steps 5–10, direct reading for steps 1–4 and cross-verification of all ten), followed by targeted repairs, then re-verification via `tsc`, `expo export`, and interactive testing of the exported web bundle in headless Chromium (no iOS/Android simulator available in this environment — same constraint as Phase 0).

**Headline finding:** The journey was not one missing feature away from working — it was **three independent, disconnected subsystems** that had each been built correctly in isolation but never wired to each other: (1) account creation, (2) the anonymous onboarding/mission-launch UI, and (3) the real Supabase-backed progress system. A learner could create an account and never be asked to use it; could "complete" Mission 001 and have literally nothing saved anywhere durable; and reopening the app always showed the marketing welcome screen again, session or no session. All three are fixed in this pass, scoped tightly to what the ten-step journey requires — not to every gap this trace surfaced.

---

## A. The trace — what the code actually does

### Steps 1–4: Launch, create account, login, onboarding

- **Launch** (`app/_layout.tsx` → `app/index.tsx`): fine, unchanged from Phase 0.
- **Create account** (`app/auth/sign-up.tsx` → `src/services/auth/supabaseAuthProvider.ts` → `supabase.auth.signUp()`): the Supabase call itself is correct, and a real database trigger (`supabase/migrations/002_auth_profile_trigger.sql`, `handle_new_user()`) auto-creates a matching `learner_profiles` row synchronously on every new `auth.users` insert, reading `display_name`/`native_language`/`learning_language` from the signup metadata. This part was already solid.
- **Onboarding** (`app/language.tsx` → `/goal` → `/ability` → `/personality` → `/world`, or `/ability` → `/placement`): entirely anonymous, entirely local — every screen only passes route params forward. `src/services/onboarding/completeOnboarding.ts` and `onboardingDraft.ts` exist, are correctly written, and are **never imported by anything in the app** (confirmed by grep — zero matches outside their own file). Nothing in the onboarding chain ever creates or touches an account.
- **The disconnect:** `app/auth/sign-up.tsx` and `app/auth/sign-in.tsx` both did `router.replace("/")` on success — back to the marketing welcome screen, not into onboarding and not into the app. The welcome screen has no auth-awareness at all. There was no route from the "Start your journey" onboarding chain into account creation, and no route from account creation back into "you're now signed in, here's your first mission." Two fully-built flows, zero connection between them. `sign-up.tsx` also hardcoded `nativeLanguage: "es", learningLanguage: "en"` regardless of what a user might have chosen in the (disconnected) language-selection screen.
- Also found: `src/services/navigation/authRedirect.ts` — a small, correct routing-decision helper (`resolveAuthDestination`) — existed, was never imported anywhere, and its own logic pointed at a route (`/onboarding`) that does not exist in `app/` at all (the real entry point is `/language`).

### Step 5: Complete placement

This one was mostly real: `app/placement/index.tsx` → `usePlacementTest` → `src/services/placement/{placementRepository,completePlacement,placementEngine,evidenceBuilder}.ts` performs genuine Supabase writes to `placement_sessions`/`placement_answers`, computes a real CEFR level, and correctly calls `updateLearnerProfile()` to advance `learner_profiles.estimated_level` and `current_mission_sequence` — column names verified against `supabase/migrations/006_placement_sessions.sql` and `001_alpha_product_foundation.sql`. Two real defects:
1. `usePlacementTest.start()` throws `Error("Learner is not authenticated.")` if `learner` is null — and the screen's button (`onPress={start}`) had no `.catch()`, so an unauthenticated visitor pressing "Start placement test" got a silent, unhandled promise rejection: the button visibly did nothing.
2. The screen itself had no guard at all preventing an unauthenticated visitor from reaching it in the first place, given onboarding never requires an account (see Steps 1–4).

### Step 6: Start first mission

`app/missions.tsx`'s dispatch logic (`openMission()`) is fine on its own terms, but it determines what's "unlocked" using `src/services/learner/storage.ts` — a **local, AsyncStorage-only** `LearnerProfile`, completely separate from the Supabase-backed `learner_profiles` table that placement (Step 5) writes to. Placement's real, persisted `current_mission_sequence` has zero effect on what `missions.tsx` shows as unlocked. Separately, `app/cafe.tsx` (Mission 001's real entry screen, reached from `/world`'s "Meet Sofia" card) had no authentication check whatsoever — anyone could reach and start Mission 001 with no account.

### Step 7: Complete first mission

`app/conversation.tsx` imports four functions from `src/services/missions/mission001Session.ts` (`createMission001Session`, `finalizeMission001`, `markObjectiveComplete`, `recordAssistance`) and **never calls any of them** — confirmed by grep, each identifier appears exactly once, in the import line. Completion is actually driven by a second, separate local mechanism (`respondToMission001` in `src/services/conversation/mission001.ts`), which flips an in-memory `completed` flag. Even if the orphaned functions had been called, `mission001Session.ts` has zero Supabase calls of its own — it is pure in-memory object transformation. On completion, the screen navigated to `/mission-complete` passing `mission: "001"` — but `mission-complete.tsx` reads `missionId`, not `mission`, from its params, so the mission identity silently fell back to a hardcoded default and `earnedXp` was never passed at all (always displayed as `0`).

### Step 8: Save progress

The real, correct, schema-matching function for this — `src/services/progress/completeMission.ts`'s `completeMission()` — records mission completion, updates the learner's streak, evaluates and unlocks achievements, and advances `current_mission_sequence`. **It has zero callers anywhere in the app** (confirmed by grep for both `completeMission(` and its internal `recordMissionCompletion` — no matches outside their own definitions). The screen that actually runs after Mission 001 finishes, `app/conversation-review.tsx`, does write learner progress — but only to the same local AsyncStorage system Step 6 uses (`src/services/learner/storage.ts`), never to Supabase, and using the legacy mission-ID format (`"001"`) rather than the catalog format (`"001-es"`/`"001-en"`) other missions use.

### Step 9: Reopen app

This one was already correct. `src/providers/AuthProvider.tsx` calls `supabase.auth.getSession()` on mount and subscribes to `onAuthStateChange`; `src/services/supabase/client.ts` correctly configures the Supabase client with `AsyncStorage` as the session storage adapter, `persistSession: true`, `autoRefreshToken: true`. Nothing stale is served — `learner` is freshly refetched from Supabase on every mount. No defect found here in either phase of this audit.

### Step 10: Confirm progress persists

The dashboard's read path (`app/(tabs)/index.tsx` → `useDashboard` → `getDashboardSummary()`) queries the exact same tables and columns that `completeMission()` (Step 8) would write to, verified column-for-column against the migrations — there is no reader/writer naming mismatch. The only reason progress didn't appear on reopen is that nothing ever wrote it in the first place (Step 8's defect), not a defect in the read path itself.

---

## B. What was repaired (in scope) vs. what was left (out of scope)

Repaired, because the ten-step journey cannot complete without it:

1. **Auth-aware root redirect.** `app/index.tsx` now checks `useAuth()`; a returning, authenticated learner is redirected straight to `/(tabs)` instead of seeing the marketing welcome screen again. Fixed `authRedirect.ts`'s `resolveAuthDestination()` (previously orphaned, previously pointed at a non-existent `/onboarding` route) and wired it in.
2. **Post-auth navigation.** `app/auth/sign-up.tsx` and `app/auth/sign-in.tsx` now route to `/(tabs)` on success (or to a forwarded `returnTo` target for sign-up — see next point) instead of dead-ending at `/`.
3. **Connected account creation to the points that actually require it.** Rather than forcing a sign-up gate onto every onboarding screen (which would be a bigger, riskier change than this flow needs, since `native`/`learning` are the only onboarding choices that are actually schema fields — `goal`/`ability`/`personality` are display-only flavor, not persisted anywhere, confirmed against the `learner_profiles` migration), the gate is placed exactly at the two points where an account first becomes required: `app/cafe.tsx` (Mission 001 launch) and `app/placement/index.tsx`. Both now redirect an unauthenticated visitor to `/auth/sign-up`, forwarding their in-progress onboarding params (`native`, `learning`, `goal`, `ability`, `personality`) plus a `returnTo` marker; sign-up now uses the forwarded `native`/`learning` (instead of hardcoded `es`/`en`) and returns the user to exactly where they came from with the same params intact.
   - Found and fixed a real race condition while building this: gating the redirect-away-from-cafe/placement decision on `learner` (which needs a second async Supabase fetch to populate after a session exists) rather than `isAuthenticated` (set synchronously with the session) meant a freshly-created account could bounce straight back to the sign-up screen while its profile was still loading. Fixed by gating on `isAuthenticated` for the redirect decision, while still using `learner` for the "show a loading spinner, not the real screen" decision.
4. **Wired Mission 001 completion to the real Supabase progress system.** `app/conversation.tsx` now calls the real `completeMission()` (learnerId from `useAuth()`, missionId in the correct catalog format `"001-{learning}"`, a real computed XP value from `mission001.baseXp + mission001.completionBonusXp`) at the moment `missionState.completed` becomes true, guarded by a ref so it only fires once. Removed the four dead imports (`createMission001Session`, `finalizeMission001`, `markObjectiveComplete`, `recordAssistance`) that were never called — they were actively misleading next to the real fix. Also fixed the `mission` → `missionId` param-name bug and now forward a real `earnedXp` value to `/mission-complete`, which as a side effect also fixes `/conversation-review`'s catalog lookup (it was matching against `"001"`, which doesn't exist in `missionCatalog`; it now correctly receives `"001-es"`/`"001-en"`, which does).
5. **Fixed the placement screen's unhandled-rejection button** and gave it the same auth gate as `cafe.tsx`.

Found but deliberately **not** repaired, because it is not required for this specific ten-step journey and repairing it would be materially larger, riskier work than "repair only blockers required for this flow" permits:

- **`missions.tsx`'s mission-unlock logic still reads local AsyncStorage, not Supabase.** This does not block the ten-step journey (Mission 001 is always unlocked by default and is reached via `/world`'s hardcoded-unlocked "Café" location, not through `missions.tsx`'s gating logic), but it does mean placement's real, persisted `current_mission_sequence` currently has no visible effect on the app, and that missions 2+ would have the same "local-only, never reaches Supabase" problem Mission 001 had before this pass. Reconciling the two learner-profile systems app-wide is a separate, larger architectural task — see the blocker list below.
- **`app/conversation-review.tsx` still also writes to local AsyncStorage** (in addition to, now, the real Supabase write this pass added directly in `conversation.tsx`). Left alone deliberately: it's a large (416-line), separately-scoped file, its local write is harmless now that the real write happens independently and earlier in the flow, and touching it wasn't required to make Step 7/8 pass.
- **Admin route access control, the duplicate release-readiness screens, dead social-feature buttons, remote push, offline sync transport** — all still open from the Phase 0 gap register; none intersect this journey.

---

## C. Per-step result

| Step | Result | Reason |
|---|---|---|
| 1. Launch app | **Pass** | Verified in Phase 0 and re-verified here; no regression. |
| 2. Create account | **Pass** (code path), **Not Testable** (live signup) | `supabase.auth.signUp()` call, DB trigger, and error handling are all correct and were exercised against the real network boundary in this pass — submitting the form against the placeholder `.env` credentials correctly fails with a friendly "Unable to connect" message rather than crashing, confirming the whole path up to that boundary works. Actually creating an account requires a real Supabase project (see §D). |
| 3. Login | **Pass** (code path), **Not Testable** (live login) | Same as above — `supabase.auth.signInWithPassword()` path and post-login navigation (`/(tabs)`) are correct and were exercised up to the same network boundary. |
| 4. Complete onboarding | **Pass** | Onboarding screens correctly collect and forward native/learning/goal/ability/personality; the two points where this needs to become account-linked (mission launch, placement) now correctly gate on auth and forward the real language choice into account creation instead of discarding it. |
| 5. Complete placement | **Pass** (code path), **Not Testable** (live writes) | Real Supabase writes with correct schema; auth gate now added; unhandled-rejection bug fixed. Actually completing a placement session requires a live backend to confirm the writes land (see §D). |
| 6. Start first mission | **Pass** | `/world` → `/cafe` → "Start conversation" → `/conversation` now correctly requires and receives an authenticated learner; Mission 001's scripted conversation renders and functions (verified interactively, zero page errors). |
| 7. Complete first mission | **Pass** | The learner-facing completion flow (finishing the scripted conversation, "Mission complete" state, "Review mission" button) works; the dead orphaned-import bug and the `mission`/`missionId` param bug are fixed. |
| 8. Save progress | **Pass** (code path), **Not Testable** (live write) | `completeMission()` is now actually called with correct arguments at the correct moment. Confirming the row actually lands in `mission_progress`/`learner_stats` requires a live Supabase backend (see §D). |
| 9. Reopen app | **Pass** | No defect found in either audit pass; session restore via `AuthProvider` + AsyncStorage-backed Supabase client is correct and was already working. |
| 10. Confirm progress persists | **Not Testable** | The write path (Step 8) and read path (dashboard) use matching tables/columns by static analysis, and the read path was already verified rendering correctly (graceful "unavailable" state without a backend, in Phase 0). Confirming an actual write is visible after actual completion requires a live backend end-to-end run — this is the one step that is architecturally ready but has never been executed against real data. |

No step is a hard **Fail** after this pass. Every step is either fully verified, or verified up to the exact point a live backend becomes required — and none of the remaining "Not Testable" items are blocked by anything in this codebase; they're blocked by not having a live Supabase project connected in this environment.

---

## D. What a live backend requires (do not fake success)

Steps 2, 3, 5, 8, and 10 cannot be verified end-to-end without a real, reachable Supabase project. This environment has neither a real Supabase project nor a way to run one locally (`docker ps` confirms the Docker CLI is present but no daemon is running — `supabase start`, which needs Docker, is not usable here). No such attempt was faked; every result above marked "Not Testable" is exactly that, not a disguised pass.

To complete verification, a human (or a session with real credentials) needs to:

1. **Create a Supabase project** at [supabase.com](https://supabase.com) (or point at an existing one for this app).
2. **Run every migration in `supabase/migrations/` in order** (001 through 018) against that project — via the Supabase CLI (`supabase db push` or `supabase migration up`) or by pasting each file into the SQL editor in order. This creates `learner_profiles`, `mission_progress`, `learner_stats`, `placement_sessions`, `placement_answers`, and everything else the app queries, plus the `handle_new_user()` trigger this report relies on.
3. **Set these environment variables** in a `.env` file at the repo root (copy `.env.example` and fill in real values):
   - `EXPO_PUBLIC_SUPABASE_URL` — the project's API URL (`https://<project-ref>.supabase.co`)
   - `EXPO_PUBLIC_SUPABASE_ANON_KEY` — the project's anon/public key (Project Settings → API)
   - The other `.env.example` keys can stay as placeholders/defaults; they're not required for this journey.
4. **Run the app** (`npx expo start`, then open on a device/simulator or `--web`) and walk through the ten steps for real: create an account with a real email, verify the DB trigger created a `learner_profiles` row (Supabase Table Editor), complete onboarding/placement, start and finish Mission 001, and confirm `mission_progress`/`learner_stats` rows exist and the dashboard reflects them after a fresh reopen.
5. Optionally, disable email confirmation in Supabase Auth settings for faster manual testing (Authentication → Providers → Email → "Confirm email" toggle) — otherwise step 2's `signUp()` won't return an active session until the email link is clicked, which would itself look like a "failure" of this pass's wiring if not accounted for.

---

## E. Remaining blocker list (ranked)

### Critical
- **None.** Every blocker that would prevent the ten-step journey from completing against a real backend has been repaired in this pass.

### High
- **`missions.tsx` / `adaptiveMissionSelection.ts` ignore the real backend profile.** Placement's computed starting mission and mission-2-onward unlock state are invisible to the app because this logic reads a local, anonymous AsyncStorage profile instead of `learner_profiles`/`mission_progress`. This doesn't block the ten-step journey (Mission 001 is always reachable) but it means the app's adaptive-placement value proposition doesn't actually work past mission 1, and every mission after the first has the same "completes locally, never reaches Supabase" gap Mission 001 had before this pass.
- **`app/conversation-review.tsx` and the whole local `src/services/learner/storage.ts` system remain unreconciled with the Supabase-backed profile/progress system.** Two parallel "learner progress" concepts still coexist; this pass bridged the gap for Mission 001's specific completion moment, not the underlying architecture.

### Medium
- **`supabaseAuthProvider.signIn()` throws a hard, unrecoverable error** ("Learner profile is missing. Complete onboarding to continue.") if a Supabase Auth user exists with no matching `learner_profiles` row. Should not occur via this app's own sign-up flow (the DB trigger guarantees a profile), but there is no recovery UI if it ever does (e.g., an account created outside the app, or a trigger failure) — the user just sees a static error message with nowhere to go.
- **`app/placement/result.tsx` is dead code** — nothing in the app navigates to it; `app/placement/index.tsx` handles the same "completed" state inline. Not a defect, just an unused file worth removing in a later cleanup pass.

### Low
- **XP awarded for Mission 001 is currently a fixed constant** (`mission001.baseXp + completionBonusXp = 125`) rather than derived from actual objective-by-objective performance, since the two parallel Mission-001-state systems (`mission001.ts`'s `respondToMission001`, which drives the real chat, vs. the orphaned `mission001Session.ts`, which tracked per-objective XP but was never wired to the chat) were not reconciled in this pass — reconciling them was judged out of scope (a chat-logic rewrite, not a "repair") for the ten-step journey, which only requires that completion be detected and saved, not that the XP be behaviorally dynamic.
- **`docs/AUTH_INTEGRATION_GUIDE.md` and related integration guides** may now be stale relative to the actual wiring in this pass (they predate the fixes here) — worth a documentation pass later, not urgent.
