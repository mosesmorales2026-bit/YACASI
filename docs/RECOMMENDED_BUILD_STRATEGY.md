# YACASI Recommended Build Strategy

Companion to `docs/TECHNICAL_AUDIT.md` and `docs/IMPLEMENTATION_GAP_REGISTER.md`. This document answers one question directly, then lays out the concrete path to get from "does not build" to a real, testable app.

---

## The decision

**Continue developing this repository. Do not start a clean new Expo project.**

### Reasoning

Every blocking defect found in this audit is an **integration or wiring bug**, not an architectural flaw:

- The dependency conflict is a version-pin mismatch in `package.json` (one-line-per-package fix).
- The TypeScript failure is one missing `}` in one file.
- The app-crashing auth bug is a missing wrapper component in one 11-line layout file (`app/_layout.tsx` needs to render `<AppProviders>` instead of rendering `<Stack>` bare).
- The route conflicts are a matter of deleting one of two competing files per route.
- The dangling navigation target is one line pointing at the wrong path.

None of these require re-architecting anything. Contrast that with what a clean restart would throw away:

- **A real, matching Supabase schema and data-access layer** — 18 migrations, row-level security, and ~20 correctly-implemented repository modules covering profiles, progress, achievements, vocabulary, placement, daily practice, conversation/speech storage, notifications, offline caching, analytics, support, accessibility, and crash reporting. This is the majority of the genuine engineering effort in the project, and it is sound.
- **70 missions of curriculum content and scenario definitions**, bilingual (English/Spanish), with a working recommendation/unlocking engine (`missions.tsx`, `adaptiveMissionSelection.ts`, `unitProgress.ts`).
- **~30 production-ready screens** that are correctly built once the auth provider is mounted.
- **Two working, real OpenAI-backed Edge Functions** (`yacasi-ai`, `yacasi-transcribe`) that only need to be connected to the client, not rebuilt.

A rewrite would spend months re-earning ground this repository already holds, in order to fix problems that are, in aggregate, days of focused work. The right move is a disciplined stabilization pass on this codebase — not a restart.

**The one caveat:** none of the "complete" claims in `docs/TASK0XX_*` or the `npm run validate:*` output should be trusted at face value going forward. Those checks only verify file existence and crude string matches, not real behavior (see audit §8/§9 and the gap register). Every domain marked "Production Ready" in the gap register was independently verified against actual source and migrations during this audit — treat that classification, not the project's own self-reports, as the current source of truth, and re-verify anything not covered here before building on top of it.

---

## Phase 0 — Stop the bleeding (before any new feature work)

Goal: get the project to build, type-check, and launch to a blank authenticated screen. Nothing else. This should take a small, bounded amount of engineering time, not a planning cycle.

1. Fix `app/placement/index.tsx`'s missing closing brace (blocks `tsc` for the entire project).
2. Add `expo-linking` and `react-native-screens` to `package.json` dependencies; reconcile the `expo-constants` version with what `expo-router@6` requires; get `npm install` to succeed **without** `--legacy-peer-deps`; commit the resulting lockfile.
3. Wrap `app/_layout.tsx`'s `<Stack>` in `<AppProviders>`.
4. Delete one file from each conflicting route pair: choose which `/conversation` implementation survives (recommend keeping `conversation/index.tsx`, the one wired to the generic `useAiConversation()` hook, once that hook is pointed at a real provider — see Phase 2) and delete the other; delete the placeholder `app/placement.tsx` now that the real `placement/index.tsx` will compile.
5. Fix the dashboard's dangling `/mission/${sequence}` navigation target — route it through the same mission-launch logic `missions.tsx` already uses.
6. Add a `Tabs` layout at `app/(tabs)/_layout.tsx` so `dictionary.tsx`, `practice.tsx`, and `review.tsx` become reachable, or explicitly decide tabs aren't part of the IA and relocate those three screens into the reachable navigation tree instead.
7. **Exit criterion:** `npm install` (clean), `npx tsc --noEmit` (zero errors), `npx expo export` (succeeds), and a manual cold start on at least one platform reaches the dashboard while authenticated, without a crash.

Do not proceed to Phase 1 until Phase 0's exit criterion is met and independently re-verified (not by running `npm run validate:*` — by actually building and launching the app).

## Phase 1 — Close the integrity gaps that affect trust and safety

1. Gate `/admin/*` routes behind a real authenticated-admin check (client-side redirect at minimum; RLS/server-side enforcement for the underlying queries is required regardless, since a client-side gate alone does not protect the data).
2. Wire or remove the dead-end interactions found in the audit: the welcome screen's sign-in link, the personalization/memory export/delete buttons, the social accountability/challenges toggles and buttons. A shipped button that does nothing is worse for trust than no button at all.
3. Resolve the duplicate "release readiness" screens (`admin/release-readiness.tsx` vs `release/readiness.tsx`) so there is exactly one source of truth.
4. Delete or consolidate the orphaned duplicate modules found: `src/services/auth/supabaseAuthProvider.ts` (unused), and reconcile `src/config/env.ts` vs `src/config/environment.ts` into a single environment-config module.
5. Add a real automated test framework (Jest at minimum, with `@testing-library/react-native` for component-level coverage) and write tests for the data-access layer, which is the part of the codebase most worth protecting from regression. Add a CI workflow that runs `npm install`, `tsc --noEmit`, and the test suite on every push.

## Phase 2 — Decide the AI/speech/billing question explicitly, then implement

These three domains are where "founder handoff" language and actual behavior diverge most. Before building further curriculum or UI on top of them, make an explicit, documented product decision for each:

- **AI conversation:** either wire `conversationOrchestrator.ts` to the already-working `yacasi-ai` Edge Function (verify `YACASI_TEXT_MODEL`'s default value is a real, deployable model before doing so) behind a genuine runtime switch, or commit to the deterministic engine as the actual v1 product and stop describing it internally as an interim "Alpha limitation." Shipping with the current framing (docs say "deterministic for Alpha," code has no way to become anything else) is the riskiest form of half-decision.
- **Speech/pronunciation:** same choice, for `speechOrchestrator.ts` and the `yacasi-transcribe` function.
- **Billing:** select and integrate a real payment SDK (RevenueCat is already referenced in config) before any external users can reach the paywall; until then, gate the upgrade flow from public builds rather than letting a mock purchase silently grant real access.

## Phase 3 — Fill the remaining functional gaps

Ordered roughly by how much they block a credible closed beta:

1. Offline sync transport (currently local-only; the queue never reaches the server).
2. Remote push notification delivery (currently local-only; token captured and unused).
3. Vocabulary content depth (50 dictionary entries against a 70-mission curriculum).
4. Full i18n coverage, or an honest scoping-down of the "bidirectional language support" claim to match what `translations.ts` actually covers.
5. Real store metadata (`store/metadata/*.json` currently points `privacyPolicyUrl`/`termsUrl`/`supportUrl` at `example.com`).

## Ongoing hygiene

- Stop generating new `docs/TASK0XX_*` self-validation reports as a substitute for real verification. If the `scripts/validate-*.cjs` pattern is kept, relabel it clearly as "structural completeness checks" (what it actually does) rather than "validation."
- Before marking any feature "complete" going forward, require the same standard this audit used: does it build, does it compile, is it reachable from a real navigation path, and is it backed by a real (not deterministic/mock) implementation where the product claims it is. A checklist of file names existing is not evidence of any of those.
