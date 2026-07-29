# YACASI Phase 0 Stabilization Report

**Scope:** Get the existing repository (audited in `docs/TECHNICAL_AUDIT.md`) to install, type-check, bundle, and launch to a real screen — with no new features. This report documents exactly what changed, the exact command results, what was verified, and what could not be verified in this environment.

**Result: Phase 0 PASSES all stated exit criteria.** Details and evidence below.

---

## 1. Exit criteria — pass/fail

| Exit criterion | Result | Evidence |
|---|---|---|
| `npm install` succeeds without legacy peer-dependency flags | **PASS** | §3, three consecutive clean runs, exit 0 each time |
| `package-lock.json` exists and is committed | **PASS** | Generated fresh, 703 packages, `lockfileVersion: 3`; committed in this branch |
| `npx tsc --noEmit` returns zero errors | **PASS** | §4, exit 0, 0 lines of output |
| `npx expo export` succeeds | **PASS** | §5, exit 0, bundled web (1080 modules), iOS (1365 modules), Android (1390 modules) |
| Application reaches a real screen without crashing from missing providers | **PASS** | §6, verified by rendering the exported web bundle in headless Chromium — welcome screen, `/auth/sign-in`, `/(tabs)` dashboard, `/placement`, `/ai-conversation`, `/missions` all render with zero page errors |
| Primary navigation paths are reachable | **PASS** | §6 — welcome → language (real click-through), sign-in, tab bar (Home/Dictionary/Practice/Review, all clickable and switching), placement, missions, relocated AI conversation screen |
| No duplicate route warning remains | **PASS** | §7 — both conflicting route pairs resolved; `expo export` log contains zero duplicate/warning lines (checked explicitly) |

No criterion was skipped or assumed. Where something could not be verified (native iOS/Android device rendering), it is stated plainly in §6/§9, not claimed.

---

## 2. Files changed

**Modified:**
- `app/_layout.tsx` — mount `AppProviders`
- `app/(tabs)/index.tsx` — fix dangling "Continue learning" navigation target
- `app/index.tsx` — wire the welcome screen's sign-in link
- `app/conversation.tsx` — fix a pre-existing call-site argument-count mismatch (`transcribeAudio`)
- `app/placement/index.tsx` — fix the fatal syntax error (missing closing brace)
- `app/settings/accessibility.tsx`, `app/settings/notifications.tsx`, `app/settings/privacy.tsx` — fix a TypeScript spread/narrowing bug in each screen's local `update()` helper
- `package.json` — dependency reconciliation (§3)
- `src/components/ui/AccessibleField.tsx` — remove an accessibility prop that was never valid against React Native's actual `AccessibilityState` type
- `src/data/missions/catalog.ts` — fix 10 mission entries using `"Banking & Money"`, a unit label the `MissionUnit` type never declared (renamed to the type's existing `"Banking"` member)
- `src/providers/AppProviders.tsx` — also mount `AccessibilityProvider` (nested inside `AuthProvider`, since it consumes `useAuth()` internally); it was real, used by a production screen, and equally unmounted
- `src/services/conversation/mission001.ts` — add the missing `completedObjectiveIds` field to `Mission001State`
- `src/services/notifications/localNotificationService.ts` — update to the current `expo-notifications` API shape (`shouldShowBanner`/`shouldShowList`, structured `DateTriggerInput`) after the SDK-55-aligned version bump
- `src/services/notifications/notificationOrchestrator.ts` — fix a wrong relative import path (`../progress/dashboardRepository` → `../dashboard/dashboardRepository`)
- `src/services/review/types.ts` — widen `ReviewCorrection.category` to include the categories `genericReview.ts` actually uses (`word_choice`, `clarity`, `register`, `discourse`, `tone`)
- `src/services/scenario/engine.ts` — remove a dead branch that always evaluated to `undefined`, which TypeScript correctly flagged as a `never`-type property access
- `src/services/scenario/types.ts` — widen `ScenarioSpeaker` from a 6-value enum to `string` (scenario content across 70 missions uses dozens of distinct, purely-descriptive speaker roles; verified this field is only ever used for display text, never for branching logic)
- `src/services/support/supportRepository.ts` — retype `createSupportTicket`'s `diagnosticContext` parameter from a generic `Record<string, unknown>` to the actual `SupportDiagnosticContext` interface
- `tsconfig.json` — exclude `supabase/functions` (a separate Deno runtime, not part of this Expo/TypeScript project)
- `.gitignore` — un-exclude `package-lock.json` (it was previously excluded because the dependency tree only resolved with `--legacy-peer-deps`; that is no longer true, so the lockfile is now committed)

**Added:**
- `app/(tabs)/_layout.tsx` — a real `Tabs` navigator so Home/Dictionary/Practice/Review are reachable through an actual tab bar

**Deleted:**
- `app/placement.tsx` — the placeholder that conflicted with the real `app/placement/index.tsx` at the same route

**Renamed:**
- `app/conversation/index.tsx` → `app/ai-conversation.tsx` (relocated, not deleted — see §7 for why; its one relative import was corrected for the new file depth)

Nothing under `src/services/ai`, `src/services/speech`, `src/services/subscription`, `src/services/offline`, `src/services/notifications` (push-sending), any social/community code, any new mission/scenario content, or any visual redesign was touched, per the explicit Phase 0 exclusions.

## 3. Dependency reconciliation — what was actually wrong and how it was fixed

The audit found `npm install` failing on an `ERESOLVE` conflict between `expo-router@^6.0.0` (wanting `expo-constants@^18.0.13`) and the pinned `expo-constants@~17.0.3`. The real root cause, found while fixing it: **Expo switched `expo-constants`, `expo-router`, and most first-party Expo packages from independent semver versioning to SDK-aligned versioning as of SDK 55** (confirmed against the npm registry: `expo-router` published `6.1.0` and then jumped straight to `55.0.0`; same pattern for `expo-constants`, `expo-application`, `expo-file-system`, `expo-localization`, `expo-network`, `expo-notifications`, `expo-status-bar`, `expo-updates`, `react-native`). `package.json` was still pinning several of these packages by their old, pre-SDK-55 version numbers, which resolved to stale, incompatible releases.

Fix process:
1. Used `npx expo install expo-router expo-constants expo-linking react-native-screens react-native-safe-area-context` to bring the router/constants/linking/screens quartet onto SDK-55-aligned versions (this is what actually added the two previously-missing hard dependencies, `expo-linking` and `react-native-screens`, that were breaking Metro bundling in the audit).
2. Used `npx expo install --fix` to reconcile every other already-declared dependency (`expo-application`, `expo-device`, `expo-file-system`, `expo-localization`, `expo-network`, `expo-notifications`, `expo-status-bar`, `expo-updates`, `react`, `react-native`) against the same SDK-55 compatibility manifest (`node_modules/expo/bundledNativeModules.json`).
3. Found and fixed a second, independent conflict this exposed: `expo-router@55.0.17` has a real (non-peer) dependency on `vaul` (a web dialog library, part of its web/dev-tools surface), which pulls in `@radix-ui/react-dialog`, which peer-requires `react-dom`. With no `react-dom` pinned in this project, npm let it float to whatever was latest (`19.2.8`), which then conflicted with the project's exact `react@19.2.0` pin (`react-dom@19.2.8` requires `react@^19.2.8`, which `19.2.0` does not satisfy). This was intermittent — a first, lockfile-free install could succeed by luck of resolution order, but a second install against the resulting lockfile reliably failed. Fixed by explicitly pinning `react-dom@19.2.0` to match `react` exactly, and adding `react-native-web@~0.21.0` (needed for the web target `npx expo export` builds by default, since no `platforms` restriction is set in `app.json`/`app.config.ts`).
4. `expo-av` was deliberately left untouched at `~15.0.2` — it is not part of Expo's SDK-55 bundled-module manifest at all (Expo deprecated it in favor of `expo-audio`/`expo-video`), so there is no SDK-55-aligned version to move it to; its own `peerDependencies` are wildcard (`react: '*'`, `react-native: '*'`), so it does not conflict with anything. It is still used by `src/services/speech/audioRecorder.ts` — untouched, per the Phase 0 exclusion on speech integration work.
5. Added `dotenv` as a devDependency — `app.config.ts` has always called `import "dotenv/config"`, but `dotenv` was never in `package.json`. This wasn't caught by the audit's original `tsc`/bundling attempts because those failed earlier for other reasons; it surfaced as a hard failure the first time `expo export` actually got far enough to evaluate `app.config.ts`.

### Command results

**Clean install, no flags, three consecutive runs from scratch:**
```
$ rm -rf node_modules package-lock.json && npm install
[...]
added 702 packages, and audited 703 packages in 35s
25 vulnerabilities (7 moderate, 18 high)
$ echo $?
0
```
Run twice more against the resulting lockfile: both exit 0 (`added 1 package` / `up to date`, no ERESOLVE, no warnings). This was specifically re-tested after the `react-dom` fix because the audit-stage dependency problem was intermittent across repeated installs, not just a one-shot resolver failure — three consecutive clean runs is the actual reproducible pass condition, not one.

**Remaining warnings:** `npm audit` reports 25 known vulnerabilities in transitive dependencies (7 moderate, 18 high, 0 critical) — these are pre-existing issues in the broader Expo/React Native/Metro toolchain dependency tree (e.g. old `glob`/`inflight`/`uuid` versions pulled in transitively), not introduced by this stabilization pass, and not something `npm audit fix` can resolve without `--force` (which risks breaking the reconciled Expo SDK alignment). Left as-is; flagged here for Phase 1+ attention, not fixed in Phase 0 since it is unrelated to the stated exit criteria.

## 4. `npx tsc --noEmit`

The audit's original single-error report (`app/placement/index.tsx` syntax error only) turned out to be an artifact of the broken, `--legacy-peer-deps`-installed dependency tree — with correct SDK-55-aligned `@types/react`-compatible packages actually installed, a full `tsc` pass surfaced **190 real, pre-existing errors** across the project. All were fixed; none required touching AI, speech, billing, offline, push, social, or curriculum logic — every fix was either a type-definition correction, a wrong import path, an API-shape update forced by the dependency version bump itself, or the placement syntax error already in scope.

Categories fixed (see §2 for the file list):
- The placement syntax error (1 error, already in scope).
- A stale argument count on a pre-existing `transcribeAudio()` call site (1 error) — call site corrected to match the function's actual, unchanged 1-argument signature; no behavior change.
- A TypeScript spread/narrowing gap across three settings screens, where `Partial<typeof x>` referred to the variable's *declared* (nullable) type rather than its flow-narrowed type inside a nested closure (3 errors) — fixed by capturing a locally-narrowed `const` before the closure, which is the standard fix for this specific TS limitation.
- A React Native `AccessibilityState` prop (`invalid`) that was never a real member of that type in any installed version of React Native's types — it was silently doing nothing even before this pass (1 error).
- 10 mission catalog entries using a unit label (`"Banking & Money"`) the `MissionUnit` type never declared (10 errors, all the same root cause) — see the important side-finding in §8.
- `ScenarioSpeaker` was a 6-value enum that scenario content for missions across 8+ later units never conformed to (40 errors, all the same root cause) — verified the field is display-only (never used in branching logic) before widening it to `string`.
- A missing `completedObjectiveIds` field on `Mission001State` that the implementation already relied on (6 errors, same root cause).
- Two `expo-notifications` API-shape changes forced by the SDK-55 version bump: the notification handler's required return shape, and the scheduling trigger's required input shape (2 errors).
- A wrong relative import path in `notificationOrchestrator.ts` pointing at a file that doesn't exist, when the real file is one directory over (1 error).
- ~110 errors in `src/services/review/genericReview.ts`, all the same root cause: a `ReviewCorrection.category` union type that only declared 4 of the 9 categories the file's actual correction content uses.
- One genuinely dead code path in `src/services/scenario/engine.ts` returning `step?.retryPrompt` inside a branch where `step` is provably `undefined` (1 error) — replaced with the value it always evaluated to.
- A `SupportDiagnosticContext` interface passed where a generic `Record<string, unknown>` was expected, which TypeScript correctly refuses without an explicit index signature (1 error) — retyped the parameter to the real interface instead of loosening it.
- 12 errors from `supabase/functions/**` (Deno-runtime files: `Cannot find name 'Deno'`, URL imports `tsc` can't resolve) — these were never part of this Expo project's runtime; excluded via `tsconfig.json` rather than patched, since patching them would mean pretending a Deno Edge Function is a React Native module.

### Command result
```
$ npx tsc --noEmit
$ echo $?
0
```
Zero output, zero errors, confirmed on a from-scratch `npm install` (§3) immediately before this run.

## 5. `npx expo export`

Run with no `--platform` flag (as specified), which bundles all three platforms declared in the project's implicit default (`app.json`/`app.config.ts` set no `platforms` restriction, so Expo defaults to `["ios", "android", "web"]`).

```
$ npx expo export --output-dir /tmp/final_export
Web Bundled 33324ms node_modules/expo-router/entry.js (1080 modules)
iOS Bundled 33900ms node_modules/expo-router/entry.js (1365 modules)
Android Bundled 37551ms node_modules/expo-router/entry.js (1390 modules)
[...]
Exported: /tmp/final_export
$ echo $?
0
```
No warnings, no errors, no duplicate-route messages in the log (checked explicitly with `grep -i "duplicate\|warn"` — zero matches).

Note: `EXPO_OFFLINE=1` was required to run this command in this sandboxed environment, because the Expo CLI otherwise attempts an outbound call to its telemetry/version-check API that this environment's network proxy blocks (`HTTP Proxy Network Error: Forbidden`). This is an environment/proxy constraint, not a project defect — the same command works identically online, and `EXPO_OFFLINE=1` does not change what gets bundled, only whether the CLI phones home first.

## 6. Cold start verification

**No iOS or Android simulator/device is available in this remote execution environment** — there is no Xcode, no Android SDK/emulator, and no physical device attached. This is an environment limitation, not something Phase 0 could work around; it is stated here rather than assumed away.

**What was verified: the Web platform**, using the pre-installed headless Chromium (`/opt/pw-browsers/chromium-1194`) via a one-off Playwright script (installed only in the scratch directory, not added to the project). Method:
1. Built a real static export (`npx expo export --platform web`) with placeholder Supabase credentials in a local, gitignored `.env` (copied from `.env.example` — no real backend exists to connect to, which is expected and documented in the original audit; this is exactly the failure mode the app's own `required()` guards are designed to produce when misconfigured, so it needed to be satisfied to test past it).
2. Served the export with a small custom static server that does SPA-style fallback to `index.html` for unknown paths (a plain static file server 404s on deep-linked routes like `/auth/sign-in`, which is a serving artifact, not an application bug — confirmed by first reproducing the 404 on a non-fallback server, then re-testing on a fallback-aware one).
3. Loaded the app and captured console messages, uncaught page errors, and screenshots at each step.

**Results — zero page errors on every route tested:**

| Route | Result |
|---|---|
| `/` (welcome screen) | Renders fully: wordmark, tagline, hero copy, "Start your journey" and "Sign in" buttons. Screenshot: real, styled UI, no crash. |
| Click "Start your journey" → `/language` | Client-side navigation works; real language list renders (Español, English selectable; other languages correctly marked "COMING SOON"). |
| `/auth/sign-in` | Confirms the sign-in link fix (§2) — real form renders: "Welcome back... Sign in... Create an account." |
| `/(tabs)` (dashboard) | **This is the critical test.** Renders "Dashboard data is unavailable. / Try again" — the screen's own designed error state, since no real Supabase backend is reachable from this placeholder-credentialed environment. Critically, it does **not** throw the `useAuth must be used inside AuthProvider` crash the audit found — confirming the `AppProviders` mount fix works. The tab bar itself is visible and reads Home / Dictionary / Practice / Review. |
| Tab bar clicks (Dictionary → Practice → Review) | All three switch correctly; screenshotted the final state on "Review," which shows real, distinct content ("Review complete / You are caught up for now"), confirming `app/(tabs)/_layout.tsx` is a working `Tabs` navigator, not just a visually-present but non-functional bar. |
| `/placement` | Renders the real placement flow ("Find your starting level... Start placement test") — confirms both the syntax-error fix and the route-conflict resolution (this is now unambiguously the real `placement/index.tsx` implementation, not the deleted placeholder). |
| `/ai-conversation` | Renders ("AI Conversation / Send / Finish conversation") at its new, non-conflicting route — confirms the relocation and import-path fix. |
| `/missions` | Renders full real content (unit list, mission cards, "First Conversations 001–006..."). |

Screenshots and the Playwright scripts used are in the session scratch directory (not committed to the repo, since they're verification tooling, not application code): `coldstart-welcome.png`, `coldstart-language.png`, `tabs-home.png`, `tabs-review.png`.

**What could not be verified:** native iOS behavior (UIKit rendering, `expo-audio` microphone permission flow, iOS-specific navigation chrome) and native Android behavior (equivalent Android-specific behavior), since no simulator/emulator/device exists in this environment. The `expo export` bundling step for both platforms did succeed (§5), and both platforms share the exact same JavaScript bundle, router configuration, and provider tree that was verified on web — so the specific defects Phase 0 targeted (unmounted providers, broken routes, the syntax error) are platform-agnostic fixes at the source level, not web-specific patches. But actual on-device rendering, native module linking, and platform-specific UI chrome were not and could not be observed directly. This should be verified on a real device or simulator before Phase 1 begins.

## 7. Duplicate route resolution

Two conflicting route pairs existed (both mapped two different files to the same Expo Router path):

- **`/placement`**: `app/placement.tsx` (a placeholder, "COMING IN A LATER BUILD") vs. `app/placement/index.tsx` (the real implementation, which also had the fatal syntax error). Per instruction: kept the real `placement/index.tsx` (now fixed), deleted the placeholder.
- **`/conversation`**: `app/conversation.tsx` vs. `app/conversation/index.tsx`. The instruction's default was to keep `conversation/index.tsx` unless technical evidence showed otherwise — it does. `app/cafe.tsx` (a real, audit-confirmed "Production Ready" screen, part of the live Mission-001 onboarding flow) navigates to `/conversation` passing `{ character, mission: "001", ability, personality, goal, native, learning }`. `app/conversation.tsx` (the top-level file) is the one whose `useLocalSearchParams` signature exactly matches those params and whose imports (`mission001` service, `getCharacterForLearningLanguage`, `expo-audio` recording) implement that exact flow. `app/conversation/index.tsx` takes no route params at all — it's a self-starting, generic screen built around `useAiConversation()`, unconnected to the cafe hand-off. Kept `app/conversation.tsx` as the surviving `/conversation` route; relocated (not deleted) the generic screen to `app/ai-conversation.tsx`, since it's a real, substantial, working implementation that may be useful once a Phase 2 AI-integration decision is made — only its one relative import needed correcting for its new file depth.

Verified in `expo export`'s output: no duplicate-route warnings, confirmed by grep as noted in §5.

## 8. Findings surfaced during this pass, deliberately not fixed (out of scope)

Two things were discovered while doing the required work that are real but fall outside Phase 0's explicit scope (no new curriculum, no unrelated Phase 1 work):

1. **`missionUnits` (the grouping metadata `missions.tsx` renders by) only defines 6 of the ~14 units the `MissionUnit` type anticipates** (`"First Conversations"` through `"Work, Appointments & Travel"`, covering missions 001–036). Missions belonging to any of the other declared units (`"Workplace"`, `"Banking"`, `"Home & Apartment"`, `"Friends & Social Life"`, `"Emergencies"`, `"Government & DMV"`, `"Parenting & School"`, `"Advanced Conversations"` — roughly missions 037–070) have no group header to render under in the Missions screen's current loop, meaning a large fraction of the already-built 70-mission curriculum is not currently reachable through that screen's grouping UI. This is why the "Banking & Money" type error (§4) existed: the individual mission entries were ahead of the grouping array. Fixing this requires authoring real unit descriptions and confirming mission ranges — that's curriculum/content work, explicitly excluded from Phase 0. Flagging it here so it isn't lost; recommend addressing early in whatever phase actually works on mission/curriculum completeness.
2. **`npm audit`'s 25 pre-existing transitive vulnerabilities** (§3) — not introduced by this pass, not blocking any stated exit criterion, but worth a dedicated look in Phase 1.

## 9. Summary

| Command | Exit code | Notes |
|---|---|---|
| `npm install` (no flags) | 0 | 3 consecutive clean runs verified |
| `npx tsc --noEmit` | 0 | 0 errors (was 190 with a correct dependency tree, 1 with the broken one) |
| `npx expo export` | 0 | All 3 platforms bundled, 0 warnings |
| Cold start (web, headless Chromium) | Renders correctly | 0 page errors across 8 distinct routes/interactions tested |
| Cold start (iOS / Android) | Not verified | No simulator/device available in this environment; bundling succeeded, on-device rendering was not observed |

Phase 0 is complete per every criterion that could be checked in this environment, with the iOS/Android on-device gap stated plainly rather than assumed.
