# YACASI Technical Audit

**Audit date:** 2026-07-29
**Snapshot audited:** `Task090_Final_Founder_Handoff_Launch_Execution_Ownership_Closeout_FULL.zip`, version `1.0.0-handoff.1`
**Method:** Full repository read, dependency install, `tsc --noEmit`, Metro bundling attempt, systematic review of every file under `app/` (57 files) and every service domain under `src/services/` (~40 subfolders), cross-referenced against `supabase/migrations/` (18 files) and `docs/` (150+ files).

**Bottom line:** The repository does not build, does not type-check, and would not run even if it did, because the root layout never mounts the authentication provider that most screens depend on. Underneath those blocking defects is a genuinely substantial and mostly well-structured data-access layer, but the three features the product is actually marketed on — AI conversation, speech/pronunciation scoring, and billing — are 100% hardcoded simulations with no live path to a real model or payment provider. A large fraction of `docs/` and `src/` is self-generated process documentation and planning-as-code, not shippable product surface.

---

## 1. Does the project build?

**No.** Three independent, compounding failures, each of which is fatal on its own:

1. **`npm install` fails out of the box.** `expo-router@^6.0.0` requires `expo-constants@^18.0.13` as a peer dependency; `package.json` pins `expo-constants` to `~17.0.3`. This is a genuine `ERESOLVE` conflict, not a warning:
   ```
   npm error ERESOLVE unable to resolve dependency tree
   npm error peer expo-constants@"^18.0.13" from expo-router@6.0.24
   ```
   It only installs with `npm install --legacy-peer-deps`, which silently accepts a mismatched dependency tree.

2. **Required Expo Router peer dependencies are missing from `package.json` entirely.** `expo-linking` (a hard, non-optional peer dependency of `expo-router@6`) and `react-native-screens` are absent. Attempting to bundle the app (`npx expo export --platform ios`) fails immediately:
   ```
   Error: Unable to resolve module expo-linking from
   .../node_modules/expo-router/build/views/Unmatched.js
   ```
   This is not an edge case — it fails on the app's entry point (`expo-router/entry.js`), before a single screen renders.

3. **TypeScript does not compile.** `npx tsc --noEmit` fails on a genuine syntax error:
   ```
   app/placement/index.tsx(2,1601): error TS1005: '}' expected.
   ```
   The file's `onPress` handler opens a JSX expression container that is never closed before the next prop begins (`onPress={async()=>{...}} style={{...}}` is missing one `}`). This single missing brace fails the whole TypeScript program, not just this file.

There is no CI/CD configuration anywhere in the repository (no `.github/workflows`, no other CI config) that would have caught any of this before hand-off.

## 2. Is this a real Expo application?

**Yes, with real and current tooling — but assembled incompletely.** `package.json` declares Expo SDK 55, React Native 0.82, React 19.2, and `expo-router` 6, and these resolve to real, current, non-fabricated packages (`expo@55.0.28`, `react-native@0.82.1`, `react@19.2.8` were confirmed installed). `app.config.ts` is a legitimate dynamic Expo config with real `ios`/`android` identifiers, permissions, and an `extra` block wired to environment variables. This is not a toy or a fabricated project shape — it is a real, modern Expo Router project whose dependency manifest and entry wiring were never fully completed or verified end-to-end.

## 3. Does navigation exist?

**Partially.** `expo-router` file-based routing is used extensively and correctly for most of the 57 screens under `app/`. However:

- **No tab bar exists.** `app/(tabs)/` contains `index.tsx`, `dictionary.tsx`, `practice.tsx`, and `review.tsx`, but there is no `app/(tabs)/_layout.tsx` configuring a `Tabs` navigator. Expo Router therefore treats `(tabs)` as a non-visual path-grouping folder only. Three fully-built, real screens (`dictionary.tsx`, `practice.tsx`, `review.tsx`) are consequently **unreachable in normal use** — nothing in the app ever pushes to their individual routes, only to bare `/(tabs)`, which resolves to `index.tsx`.
- **Two pairs of routes conflict at the same path.** `app/conversation.tsx` and `app/conversation/index.tsx` both resolve to `/conversation` — and are not near-duplicates, but two substantial, independently-built, functionally different screens competing for the same route. `app/placement.tsx` (an honest placeholder) and `app/placement/index.tsx` (the real, intended implementation, which is also the file with the fatal syntax error) both resolve to `/placement`.
- **At least one confirmed dangling navigation target.** The dashboard's primary "Continue learning" button (`app/(tabs)/index.tsx`) calls `router.push(\`/mission/${sequence}\`)`. No `app/mission/` directory or dynamic route exists anywhere in the project. This is the app's central call-to-action, and it points nowhere.
- **A duplicated, contradictory feature pair.** `app/admin/release-readiness.tsx` computes real release-readiness from live config, while `app/release/readiness.tsx` renders a hardcoded `"NO-GO"` constant that can never change. Both exist, both claim to answer the same question, and they can disagree by construction.
- **`/admin/*` routes have no access control.** `app/admin/index.tsx`, `analytics.tsx`, `kpis.tsx`, `learners.tsx`, `release-readiness.tsx`, and `support.tsx` contain no role check, permission check, or redirect-if-unauthorized logic in the client route tree — despite the admin home screen's own copy stating "Administrative access must be role-based, audited, and limited." Any user who navigates to `/admin/learners` sees other learners' PII.

## 4. Does authentication exist?

**The code exists and is largely correct, but it is not wired into the running app.** `src/providers/AuthProvider.tsx` is a real, well-implemented Supabase Auth context provider (session tracking, `onAuthStateChange` subscription, sign-out). `app/auth/sign-in.tsx` and `app/auth/sign-up.tsx` are real, functional forms calling `supabase.auth.signInWithPassword` / `signUp`. A matching migration (`002_auth_profile_trigger.sql`) creates the profile-on-signup trigger.

The defect: **`app/_layout.tsx` never mounts `AppProviders` (and therefore never mounts `AuthProvider`).** It renders only `<Stack screenOptions={{ headerShown: false }} />`. `useAuth()` throws (`"useAuth must be used inside AuthProvider."`) if called outside the provider's context. At least 13 route files call `useAuth()` directly or transitively through hooks (`useDashboard`, `useDailyPractice`, `useAiConversation`, `usePlacementTest`, `useVocabularyReview`, `useAnalyticsConsent`, `useNotificationPreferences`, `useSupportCenter`, `useSpeechPractice`, `useSubscription`), including the main dashboard screen. As currently assembled, **the app would crash on the first screen that needs auth state**, which in the normal onboarding-complete flow is nearly immediate.

There is also a second, orphaned auth implementation: `src/services/auth/supabaseAuthProvider.ts` duplicates the same Supabase calls behind an `AuthProvider` interface, but is never imported anywhere in the app — dead, parallel code built and then abandoned in favor of the (also broken) provider.

## 5. Which screens are complete?

Of 57 files under `app/`, roughly **30 are Production Ready** in isolation (real UI, real service/hook wiring, functioning interactions) — e.g. `auth/sign-in.tsx`, `auth/sign-up.tsx`, `missions.tsx`, `home.tsx`, `mastery.tsx`, `unit-progress.tsx`, `settings/accessibility.tsx`, `settings/notifications.tsx`, `settings/offline.tsx`, `settings/privacy.tsx`, `settings/delete-account.tsx`, `support/index.tsx`, `support/feedback.tsx`, `pronunciation/index.tsx`, `scenario-mission.tsx`, `cafe.tsx`, `coffee-mission.tsx`, `friend-mission.tsx`, `restroom-mission.tsx`, `conversation-review.tsx`, `mission-complete.tsx`, `paywall.tsx`, `world.tsx`, the four admin screens, and the onboarding chain (`language.tsx`, `goal.tsx`, `ability.tsx`, `personality.tsx`).

"Complete" here means well-built in isolation, not shippable — nearly all of them depend on the auth context that is never mounted (§4), several depend on features that are mocked underneath (AI conversation, speech scoring, billing — see §9), and the admin screens have no access control.

## 6. Which screens are placeholders?

**Twelve confirmed placeholder screens**, several using a literally-named `Placeholder` component with static text and zero logic:

| Screen | Evidence |
|---|---|
| `app/life-mode.tsx` | `Placeholder` component; "Future real-life preparation missions will start here." |
| `app/passport.tsx` | `Placeholder` component; "Your proficiency record will be built after the learning engine foundation." |
| `app/profile.tsx` | `Placeholder` component; "Settings and learner preferences will be added later." |
| `app/talk.tsx` | `Placeholder` component; "Build Task #011 will turn this into a working text conversation prototype." |
| `app/placement.tsx` | Named `PlacementPlaceholder`; "COMING IN A LATER BUILD." Also route-conflicts with the real (but broken) `placement/index.tsx`. |
| `app/personalization/daily-plan.tsx` | Renders a hardcoded local `preview` array as if it were live data — no service call. |
| `app/personalization/memory.tsx` | State seeded from defaults only; load effect body is literally `// Replace with persisted learner settings.`; "Export" and "Delete" buttons have no `onPress` handler at all. |
| `app/release/readiness.tsx` | Hardcoded `summary` constant, fixed `"NO-GO"` decision regardless of real state. |
| `app/reliability/status.tsx` | Hardcoded `checks` array; screen itself admits "It does not represent live production monitoring." |
| `app/social/accountability.tsx` | Two `Switch` toggles wired to `onValueChange={() => {}}`; "Create invite-only group" button has no handler. |
| `app/social/challenges.tsx` | Hardcoded `challenges` array; "Join challenge" button has no handler. |
| `app/social/progress.tsx` | Hardcoded `preview` object; no service or hook wiring at all. |

`app/mission-preview.tsx` and `app/upgrade.tsx` are "Partially Implemented" rather than pure placeholders, but both self-disclose incompleteness directly in shipped UI copy (a mission stub says its "full interactive conversation will be implemented in the next mission content build"; the paywall says outright "This Alpha package uses a mock billing provider").

## 7. Which files are duplicated?

1. **`app/conversation.tsx` vs `app/conversation/index.tsx`** — same route, two competing full implementations.
2. **`app/placement.tsx` vs `app/placement/index.tsx`** — same route, placeholder vs. broken-real.
3. **`app/admin/release-readiness.tsx` vs `app/release/readiness.tsx`** — different routes, same claimed purpose, contradictory data (real vs. hardcoded).
4. **`src/config/env.ts` vs `src/config/environment.ts`** — two independent, overlapping environment-configuration modules with different validation rules, used inconsistently by different parts of the codebase (`services/supabase/client.ts` uses one, `services/release/crashReporter.ts` uses the other).
5. **`src/services/auth/supabaseAuthProvider.ts`** duplicates the Supabase auth calls already implemented (differently) inside `src/providers/AuthProvider.tsx`, and is never imported by anything — pure dead weight.
6. **`src/services/conversation/aiConversationProvider.ts`** (the real-AI interface) and **`src/services/ai/router.ts`** (the real Edge Function caller) are a parallel, unused implementation next to the deterministic one that is actually wired in (see §9).
7. Three suspicious minified, single-line source files — `app/(tabs)/practice.tsx`, `app/placement/index.tsx`, `app/placement/result.tsx` — all clustered around the same broken placement feature area, consistent with code that was reformatted or generated and never re-verified.

## 8. Which code is documentation only?

A significant fraction of `src/` is not application feature code at all, but **planning and process artifacts encoded as TypeScript modules** — `src/domain/founderHandoff.ts`, `src/release/ownershipMatrix.ts`, `src/release/launchExecutionBoard.ts`, `src/release/goldMasterDecision.ts`, `src/release/disasterRecovery.ts`, `src/release/productionSignoff.ts`, `src/qa/knownLaunchBlockers.ts`, `src/qa/evaluateAlphaQa.ts`, `src/business/*`, `src/integration/*`, most of `src/reliability/*`. These modules exist to satisfy the `scripts/validate-*.cjs` checks (see below) and to generate the `docs/TASK0XX_*` reports — they inflate the file count and apparent scope of `src/` without contributing to the running app.

`docs/` contains 150+ files. A large share of these are self-generated JSON validation reports (`TASK0XX_*_VALIDATION.json`, `TASK0XX_VALIDATION_SUMMARY.json`) written by the `scripts/validate-*.cjs` scripts, plus checklist-style markdown documents that are section headers with bullet-point item names and no actual findings. For example, the entirety of `docs/TASK088_SECURITY_REVIEW.md` is:
```
## Security Review
- Authentication checklist
- Authorization review
- Secrets management
- Dependency audit
- OWASP verification
- Penetration-test checklist
```
No review was performed; no findings are recorded. `src/qa/journeys/criticalJourneys.ts` defines 13 "critical user journeys" whose every step is hardcoded `status: "not_run"` — confirming no manual or automated QA execution has ever actually happened.

To their credit, several of these documents are candid about this: the root `README.md` states "Production implementation: incomplete... Production ready: no"; `docs/BUILD_STATUS.md` and `docs/TASK089_FINAL_PRODUCTION_SIGNOFF.md` both explicitly say production approval is rejected; `docs/TASK078_END_TO_END_ALPHA_QA.md` states the package is "not ready for external Alpha distribution" and that "automated checks validate the project structure and system contracts" only — an accurate self-description of what the validate scripts actually do.

The `scripts/*.cjs` "validation" suite (48 files, wired to `npm run validate:*`) is not automated testing. Every script inspected follows the same pattern: check that a list of files exists on disk, `readFileSync` a few of them and check for a substring via `.includes()`, then write a self-generated "passed": true/false JSON report back into `docs/`. None of them execute the application, call Supabase, run Metro, or invoke `tsc`. **There is no test framework in the project at all** — no Jest, Vitest, Detox, or `@testing-library` anywhere in `package.json`.

## 9. Which services are mocked?

The data-access layer (~20 of ~40 service domains) is real: auth session storage, learner profiles, progress/XP/streaks, achievements, vocabulary mastery, placement sessions, daily practice, weakness tracking, conversation/speech session storage, notification preferences, offline queueing (local side), analytics events/consent, support tickets/feedback/account deletion, accessibility preferences, and crash reporting all perform genuine Supabase queries against tables that exist in matching migrations (`supabase/migrations/001`–`018`).

The three headline product features are not:

- **AI conversation.** `src/services/conversation/conversationOrchestrator.ts` hardcodes an import of `deterministicConversationProvider`, which generates "AI" replies via regex pattern matching and template strings (e.g. `/\bi need renew\b/i` → a canned follow-up sentence). The real path — `src/services/ai/router.ts`, which POSTs to the `yacasi-ai` Supabase Edge Function (itself a real, working OpenAI integration) — is never imported by anything else in the codebase. It is complete, dead code.
- **Speech transcription and pronunciation scoring.** `src/services/speech/speechOrchestrator.ts` hardcodes `deterministicSpeechProvider`, whose `transcribe()` **ignores the actual recorded audio** and returns one of two canned sentences based only on language; `assessPronunciation()` derives scores from simple word-overlap arithmetic. The real path (`src/services/ai/transcription.ts` → the `yacasi-transcribe` Edge Function, which really does call OpenAI's transcription API) is likewise never imported anywhere.
- **Billing/subscriptions.** `src/services/subscription/mockBillingProvider.ts` is the only implementation of the `BillingProvider` interface. Its `purchase()` method directly flips the learner's subscription row to `active` and returns success — no payment SDK is installed in `package.json` (no RevenueCat, no StoreKit, no Play Billing). `app/upgrade.tsx` calls it directly and its own on-screen copy discloses this ("uses a mock billing provider... replace it... before public release"). The entitlement/usage-gating logic that reads subscription state is real and correct; only the thing that's supposed to create a paid subscription is fake.

Additionally, **remote push notifications do not exist** — a push token is captured and stored, but nothing in the client or the Edge Functions ever sends a push using it (local, on-device scheduled notifications via `expo-notifications` do work). **Offline sync only works locally** — the AsyncStorage-based queue is real, but the `SyncTransport` interface that would push queued changes to Supabase has no concrete implementation, and the `sync_receipts` table defined in migration `011` is never written to by anything found.

The env var documented to switch speech providers, `EXPO_PUBLIC_SPEECH_PROVIDER`, is never read anywhere in `src/` — it is a dead configuration flag. The one config surface that does compute a `speechProvider` value (`src/config/environment.ts`) only feeds it into a release-readiness checklist, not into any code path that selects an implementation — and no production `SpeechProvider` implementation exists to select even if it did.

## 10. Which APIs are missing?

- No real conversational-AI call path from the client (Edge Function exists, unused).
- No real transcription/pronunciation call path from the client (Edge Function exists, unused).
- No payment/billing SDK integration (RevenueCat, StoreKit, Google Play Billing) — none installed.
- No remote push notification sender (Expo Push API or equivalent) — token captured, never used.
- No server-side sync endpoint actually invoked by the offline queue (`SyncTransport` has no implementation).
- No CI/CD pipeline of any kind.

## 11. Which environment variables are required?

**Client (Expo, `EXPO_PUBLIC_*`, from `.env.example`):**
| Variable | Required? | Notes |
|---|---|---|
| `EXPO_PUBLIC_APP_ENV` | Optional (defaults `development`) | |
| `EXPO_PUBLIC_SUPABASE_URL` | **Required** | Throws at startup if missing (`src/config/environment.ts`, `src/config/env.ts`) |
| `EXPO_PUBLIC_SUPABASE_ANON_KEY` | **Required** | Same as above |
| `EXPO_PUBLIC_REVENUECAT_KEY` | Required in `production` env | No RevenueCat SDK is installed to consume it |
| `EXPO_PUBLIC_SPEECH_PROVIDER` | Documented, unused | Never read anywhere in `src/` |
| `EXPO_PUBLIC_ANALYTICS_ENABLED` | Optional | |
| `EXPO_PUBLIC_CRASH_REPORTING_ENABLED` | Optional | |
| `EXPO_PUBLIC_ACCOUNT_DELETION_ENABLED` | Optional | |

**Server-side (Supabase Edge Functions, from `supabase/.env.example` — must never be placed in the Expo client env):**
| Variable | Required? | Notes |
|---|---|---|
| `YACASI_AI_PROVIDER` | Required for `yacasi-ai` function | |
| `OPENAI_API_KEY` | Required for `yacasi-ai` / `yacasi-transcribe` | |
| `YACASI_TEXT_MODEL` | Required | Default in `.env.example` is `gpt-5.6-luna`, which does not correspond to a documented OpenAI model identifier — verify before deploying, this looks like a placeholder value that was never validated against a real model catalog. |
| `YACASI_TRANSCRIPTION_PROVIDER` | Required for `yacasi-transcribe` | |
| `YACASI_TRANSCRIPTION_MODEL` | Required | Default `gpt-4o-mini-transcribe` is a real model id |
| `SUPABASE_SERVICE_ROLE_KEY` | Required for `process-account-deletion` function | **Not documented in `supabase/.env.example`** — an operator following the example file would miss this |

No secrets are hardcoded anywhere in the repository — this was explicitly checked (patterns for OpenAI-style, Google-style, and JWT-style keys) and nothing was found. Credential hygiene in the source is genuinely good; the gaps are entirely about missing wiring, not leaked secrets.

## 12. Does TypeScript compile?

**No.** See §1, item 3. `npx tsc --noEmit` fails with a hard syntax error in `app/placement/index.tsx`. This is a whole-program failure, not a warning, and it alone would block any CI type-check gate or app build.

## 13. Does the app launch?

**No**, and not for one reason but three, stacked in the order a developer would hit them:

1. Metro cannot bundle the entry point (`expo-linking` unresolved).
2. Even with that dependency added, the TypeScript program does not compile (§12).
3. Even with both of those fixed, the app would render its first screen and then crash on the first component that calls `useAuth()`, because `AuthProvider` is never mounted at the root (§4).

No one has evidently run this app successfully in its current committed state; the QA journey log corroborates this (`status: "not_run"` on every entry, see §8).

---

## Summary classification

See `docs/IMPLEMENTATION_GAP_REGISTER.md` for the full per-feature table. Rough totals across screens and services surveyed:

| Category | Approx. count | Representative examples |
|---|---|---|
| Production Ready | ~30 screens, ~18 service/data domains | Auth forms, onboarding flow, missions hub, progress/dashboard data layer, settings screens, support center |
| Partially Implemented | ~8 screens, 4 major service domains (AI conversation, speech, billing, offline sync) | Upgrade screen (real UI, mock billing), conversation storage (real DB, fake AI), placement flow (real logic, broken build) |
| Placeholder | 12 screens | `life-mode`, `passport`, `profile`, `talk`, `personalization/*`, `social/*`, `release/readiness`, `reliability/status` |
| Missing | Remote push delivery, real billing SDK, server-side sync transport, CI/CD, automated tests | — |
