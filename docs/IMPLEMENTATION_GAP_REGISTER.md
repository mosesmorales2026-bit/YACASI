# YACASI Implementation Gap Register

Companion to `docs/TECHNICAL_AUDIT.md`. Every feature/domain surveyed, classified into exactly one of four categories, with the evidence and the concrete work needed to close the gap.

**Categories**
- **Production Ready** — real implementation, wired end-to-end, no known blocking defect.
- **Partially Implemented** — real code exists but is broken, disconnected, or incomplete in a way that blocks shipping.
- **Placeholder** — UI shell or stub with no real logic behind it, often self-labeled as such.
- **Missing** — no implementation exists at all.

---

## A. Platform / Build Foundation

**Updated after Phase 0 stabilization — see `docs/PHASE0_STABILIZATION_REPORT.md` for full evidence.**

| Item | Category | Evidence | Work to close gap |
|---|---|---|---|
| Dependency resolution (`npm install`) | **Production Ready (Phase 0)** | Root cause was Expo's SDK-55 versioning switch, not just one pin; every Expo-managed dependency reconciled to its SDK-55-aligned version, plus an explicit `react-dom` pin to resolve a transitive conflict from `expo-router`'s `vaul` dependency. `npm install` now succeeds with no flags, verified across 3 consecutive clean runs. | Done |
| Expo Router runtime deps | **Production Ready (Phase 0)** | `expo-linking`, `react-native-screens`, `react-native-web` added; Metro resolves the entry point cleanly on all 3 platforms | Done |
| TypeScript compilation | **Production Ready (Phase 0)** | `tsc --noEmit` returns 0 errors. With a correct dependency tree this surfaced 190 real errors (the audit's original "1 error" was an artifact of the broken install masking type resolution) — all fixed; see the stabilization report for the full breakdown | Done |
| Metro bundling / `expo export` | **Production Ready (Phase 0)** | `expo export` (no platform flag, all 3 platforms) succeeds: web 1080 modules, iOS 1365 modules, Android 1390 modules, 0 warnings | Done |
| App launch (cold start) | **Production Ready (Phase 0), web verified only** | Welcome screen, sign-in, dashboard/tabs, placement, relocated AI-conversation screen, and missions hub all render with 0 page errors in headless Chromium against the exported web bundle. iOS/Android bundling succeeds but on-device rendering was **not verified** — no simulator/device exists in the environment this pass ran in | Verify on a real iOS/Android simulator or device before Phase 1 |
| Root provider mounting | **Production Ready (Phase 0)** | `app/_layout.tsx` now wraps `<Stack>` in `<AppProviders>`; `AppProviders` also now mounts `AccessibilityProvider` (previously missing entirely, same bug class, found during this pass) | Done |
| Tab navigation UI | **Production Ready (Phase 0)** | `app/(tabs)/_layout.tsx` added; verified interactively — Home/Dictionary/Practice/Review all render and switch correctly | Done |
| CI/CD pipeline | Missing | No `.github/workflows`, no CI config of any kind found | Add at minimum: install, `tsc --noEmit`, lint, and a real test run on every PR — explicitly out of Phase 0 scope |
| Automated test suite | Missing | No Jest/Vitest/Detox/testing-library in `package.json`; `scripts/validate-*.cjs` only check file existence + string `.includes()` | Introduce a real test framework and write actual unit/integration tests for the data-access layer at minimum — explicitly out of Phase 0 scope |
| `.gitignore` | Production Ready | Added during the technical audit; `package-lock.json` un-excluded during Phase 0 now that it resolves cleanly without `--legacy-peer-deps` | Done |
| Dependency lockfile | **Production Ready (Phase 0)** | `package-lock.json` generated fresh from a clean install and committed | Done |
| `npm audit` transitive vulnerabilities | Partially Implemented | 25 pre-existing advisories (7 moderate, 18 high, 0 critical) in the broader toolchain dependency tree, not introduced by Phase 0 | Dedicated look in Phase 1; `npm audit fix --force` risks breaking the SDK-55 alignment just achieved, so do not run it casually |
| `missionUnits` grouping coverage | Partially Implemented | Only 6 of ~14 declared `MissionUnit` values have a group entry in `src/data/missions/catalog.ts`'s `missionUnits` array (covers missions 001–036 only); missions in later units have no header to render under in the Missions screen | Author the missing unit descriptions/ranges — this is curriculum/content work, out of Phase 0 scope; found while fixing a related type error (`"Banking & Money"` vs. the declared `"Banking"` unit) |

## B. Navigation & Routing

| Item | Category | Evidence | Work to close gap |
|---|---|---|---|
| File-based routing (expo-router) | Production Ready | 57 real route files, mostly correctly structured | — |
| `(tabs)` group screens (`dictionary`, `practice`, `review`) | **Production Ready (Phase 0)** | `app/(tabs)/_layout.tsx` added; verified interactively, all four tabs render and switch correctly | Done |
| `/conversation` route | **Production Ready (Phase 0)** | Conflict resolved: `app/conversation.tsx` kept as `/conversation` (technical evidence — `app/cafe.tsx`'s real Mission-001 hand-off matches its param signature exactly, the other screen took no params at all); the generic AI-conversation screen relocated to `app/ai-conversation.tsx`, not deleted | Done for the conflict; still Placeholder underneath per §E (AI conversation logic is deterministic, not real AI) — that's Phase 2+ scope |
| `/placement` route | **Production Ready (Phase 0)** | Syntax error fixed in `placement/index.tsx`; placeholder `placement.tsx` deleted | Done |
| Dashboard "Continue learning" CTA | **Production Ready (Phase 0)** | Now routes to `/missions`, the real hub that already contains the correct per-mission-type dispatch logic, instead of a route that never existed | Done |
| Release-readiness reporting | Partially Implemented (duplicated) | `admin/release-readiness.tsx` (real) and `release/readiness.tsx` (hardcoded `"NO-GO"`) both exist and can disagree | Delete the hardcoded screen or make it consume the same real evaluator — out of Phase 0 scope |
| Admin route access control | Missing | No role/permission check anywhere in `app/admin/*` | Add an authenticated-admin route guard before this is reachable in any real build — out of Phase 0 scope |
| Sign-in link on welcome screen | **Production Ready (Phase 0)** | `app/index.tsx` now routes to `/auth/sign-in`; verified the real sign-in form renders | Done |
| "Export/delete tutor memory" buttons | Missing | `app/personalization/memory.tsx`: no `onPress` handlers at all | Implement or remove — out of Phase 0 scope |
| Social feature toggles/buttons | Missing | `app/social/accountability.tsx`, `app/social/challenges.tsx`: no-op switches, unhandled buttons | Implement or remove until backing feature exists — out of Phase 0 scope |

## C. Authentication

| Item | Category | Evidence | Work to close gap |
|---|---|---|---|
| Supabase Auth integration | **Production Ready (Phase 0)** | `AppProviders` (wrapping `AuthProvider` and `AccessibilityProvider`) now mounted at root; verified `useAuth()`-dependent screens (dashboard, settings) no longer crash | Done |
| Sign-in / sign-up screens | Production Ready | Real forms, real Supabase calls, validation, error handling; verified rendering post-fix | — |
| Orphaned duplicate auth service | Missing (dead code) | `src/services/auth/supabaseAuthProvider.ts` never imported anywhere | Delete, or consolidate `AuthProvider.tsx` to use it as its implementation |
| Admin role/permission model | Missing | No role field checked anywhere in the client for admin routes | Design and implement a real role-based access model, ideally enforced server-side (RLS) too |

## D. Core Learning Data Layer

| Item | Category | Evidence | Work to close gap |
|---|---|---|---|
| Learner profile CRUD | Production Ready | Real Supabase queries, matches `001_alpha_product_foundation.sql` | — |
| Progress / XP / streaks / dashboard | Production Ready | Real queries against `mission_progress`, `learner_stats` | — |
| Achievements | Production Ready | Real `achievement_unlocks` table + repository | — |
| Vocabulary mastery / spaced repetition | Production Ready (thin content) | Real `vocabulary_mastery`/`vocabulary_exposures` tables; but `masterDictionary.json` has only 50 entries against a 70-mission curriculum | Expand vocabulary content depth before claiming full curriculum coverage |
| Placement testing (logic + storage) | Production Ready (logic), Missing (build) | Real `placement_sessions`/`placement_answers` tables and scoring logic; blocked entirely by the syntax error and route conflict in §B | Fix build defects; logic itself does not need rework |
| Daily practice | Production Ready | Real `daily_practice_sessions` table | — |
| Weakness tracking | Production Ready | Real `learning_weaknesses` table | — |
| Mission/scenario content (70 missions) | Production Ready (content), Partially Implemented (wiring) | Scenario files exist for missions 004–070 registered in `scenario/registry.ts`; missions 001–003 handled by separate dedicated modules; `catalog.ts` metadata is extensive | Verify every scenario is reachable through the real navigation flow, not just registered |
| Localization / i18n | Placeholder | `src/localization/translations.ts` covers only a handful of common/accessibility/settings keys; the vast majority of on-screen copy is hardcoded English directly in JSX across all 57 screens | Either commit to full i18n coverage or stop advertising bidirectional language support as complete |

## E. AI, Speech & Conversation

| Item | Category | Evidence | Work to close gap |
|---|---|---|---|
| Conversation session/message/correction storage | Production Ready | Real Supabase tables, matches `008_ai_conversations_memory.sql` | — |
| AI-generated conversation replies | Placeholder | `conversationOrchestrator.ts` hardcodes `deterministicConversationProvider` — regex/template replies, not a model call | Wire the orchestrator to `src/services/ai/router.ts` (already built) behind a real, read env-var-driven switch |
| Real LLM Edge Function (`yacasi-ai`) | Production Ready (function), Missing (integration) | Genuine OpenAI call server-side; **never invoked by the client** | Connect client to function; also verify `YACASI_TEXT_MODEL` default (`gpt-5.6-luna`) is a real, deployable model id before relying on it |
| Speech session / pronunciation-assessment storage | Production Ready | Real Supabase tables, matches `009_speech_and_pronunciation.sql` | — |
| Audio transcription | Placeholder | `deterministicSpeechProvider.transcribe()` ignores actual audio content, returns one of two canned sentences by language | Wire to `src/services/ai/transcription.ts` → `yacasi-transcribe` Edge Function (already built, real OpenAI call) |
| Pronunciation scoring | Placeholder | Word-overlap arithmetic, not a real pronunciation model | Replace with a real scoring provider or clearly scope this out of near-term plans |
| Provider switch (deterministic vs. production) | Missing | `EXPO_PUBLIC_SPEECH_PROVIDER` documented but never read in code; `speechProvider` computed value only feeds a checklist, not a provider selection | Implement actual runtime provider selection; currently no production `SpeechProvider` implementation exists to switch to |
| On-device text-to-speech | Production Ready | Real `expo-speech` integration, no backend dependency | — |

## F. Monetization

| Item | Category | Evidence | Work to close gap |
|---|---|---|---|
| Entitlement / usage-gate logic | Production Ready | Real, correct logic against real `subscriptions`/`daily_usage` tables | — |
| Subscription plans/pricing config | Production Ready | Real static config, consumed correctly by `upgrade.tsx` | — |
| Payment processing | Missing | No RevenueCat, StoreKit, or Play Billing SDK installed anywhere in `package.json`; `mockBillingProvider` instantly grants access with no real charge | Integrate a real billing SDK before any public or paid beta |
| Paywall / upgrade screens | Partially Implemented | Real UI, wired to the mock provider only; screen self-discloses this in shipped copy | Swap in real billing provider once selected |

## G. Notifications

| Item | Category | Evidence | Work to close gap |
|---|---|---|---|
| Local notification scheduling | Production Ready | Real `expo-notifications` usage, functioning permission flow and scheduling | — |
| Notification preferences storage | Production Ready | Real `notification_preferences` table and repository | — |
| Remote push delivery | Missing | Push token captured and stored; nothing ever sends a push using it; no server-side sender found | Build a push-sending path (Expo Push API or equivalent) if remote push is actually required for launch |

## H. Offline & Sync

| Item | Category | Evidence | Work to close gap |
|---|---|---|---|
| Local offline queue (AsyncStorage) | Production Ready | Real, functional local queueing | — |
| Mission download/caching for offline use | Production Ready | Real local cache implementation | — |
| Sync-to-server transport | Missing | `SyncTransport` interface defined, no concrete implementation found; `sync_receipts` table (migration `011`) is never written to | Implement a real transport that reconciles the local queue with Supabase |

## I. Analytics, Support, Accessibility, Crash Reporting

| Item | Category | Evidence | Work to close gap |
|---|---|---|---|
| Analytics events / consent | Production Ready | Real tables, real RPC-backed dashboard aggregate | — |
| Support tickets / feedback / account deletion | Production Ready | Full real CRUD against three real tables, plus a real Edge Function for deletion processing | — |
| Accessibility preferences | Production Ready | Real table and repository; screen is real | — |
| Crash reporting | Production Ready | Real table, real global error-handler installation | — |

## J. Admin / Operations / Gamification / Personalization (Backend)

| Item | Category | Evidence | Work to close gap |
|---|---|---|---|
| Admin operations Edge Function + migration | Partially Implemented | Function and migration exist; not deep-audited end-to-end in this pass; client route has no access control (§B) | Full trace of `admin-operations` function and add route guarding before relying on it |
| Gamification (streaks, challenges, social) tables/functions | Partially Implemented | Migration + Edge Function (`community-actions`) exist; client screens for social features are placeholders (§B/D) | Wire real screens to the real backend, or scope social features out of near-term plans |
| AI personalization tables | Partially Implemented | Migration exists (`017_ai_personalization.sql`) with plausible repository pattern; not fully traced end-to-end | Full trace before claiming this is production-grade |

## K. Documentation & Process Artifacts

| Item | Category | Evidence | Work to close gap |
|---|---|---|---|
| `scripts/validate-*.cjs` suite | Placeholder (mislabeled as validation) | File-existence + string `.includes()` checks only; no execution of the app | Replace with real automated tests, or clearly relabel these as "structural completeness checks," not validation |
| `docs/TASK0XX_*` reports | Documentation Only | Self-generated JSON/markdown, several are bullet-point checklists with no actual findings (e.g. `TASK088_SECURITY_REVIEW.md`) | Treat as a planning index, not evidence of completed work; do not carry forward the "complete" claims without re-verification |
| `src/domain/*`, `src/release/*`, `src/business/*`, `src/qa/*` planning-as-code modules | Documentation Only | Typed representations of ownership matrices, launch boards, QA journeys (all `status: "not_run"`), disaster recovery plans, etc. | Keep as historical record if useful, but exclude from any "lines of code" or "feature completeness" accounting |
| Store metadata (`store/metadata/*.json`) | Placeholder | `privacyPolicyUrl`, `termsUrl`, `supportUrl` all point to `example.com` | Replace with real, hosted URLs before any store submission |
