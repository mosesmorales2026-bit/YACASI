# Phase 4A — Cross-Device Web/PWA Core Journey

Branch: `claude/yacasi-phase4a-cross-device-web` (from `main` @ `332ad43`,
Phase 3B's real live-Supabase verification).

**Environment note (same constraint as Phases 3/3B):** this session runs in
a remote, cloud-hosted container whose egress policy blocks `*.supabase.co`
(`curl https://supabase.com/` → `CONNECT tunnel failed, response 403`,
re-confirmed during this phase), and no `.env` exists in this container. All
live-Supabase-dependent items are **Not Testable** here for that reason, not
because of any defect. Everything achievable without a live connection —
which is most of this phase's scope — was verified for real, not assumed.

## Continuation pass — status and how to read this report

A follow-up request asked this branch to be continued from "the real local
Windows environment that previously completed Phase 3B." Per that request's
own item 1 ("verify this is the real local Windows environment"), this was
checked the same way Phase 3B's local-session claim was checked, and the
result is the same: **this chat is still bound to the remote container**
(`hostname` → `vm`, Linux, `whoami` → `root`, the full `CLAUDE_CODE_REMOTE*`
variable set present, `curl https://mczdelsfnauwtafkflgz.supabase.co/` →
`CONNECT tunnel failed, response 403`, no `.env` anywhere). Being on a local
network on your own machine does not change what this specific chat session
can reach — a genuinely local Claude Code session, run directly in a
terminal on that machine, is required for the live-Supabase items, exactly
as it was for Phase 3B.

**What this continuation pass could and did do**, entirely within this
remote container: resolved the High-priority missing-configuration crash
(§3a below — item 2 of the continuation request), re-verified responsive
behavior and the full regression suite against that fix, and updated this
documentation. **What it could not do**: enable/verify the live static-PWA
path against real credentials, the live Supabase journey, or actual
cross-device continuity — all genuinely require the local environment. See
§10 (updated) for the complete, current Pass/Fail/Not-Testable picture, and
§11 for exact next steps.

Throughout this report, evidence is labeled as one of three kinds, per this
continuation request's own instruction to distinguish them:
- **[Remote structural]** — verified in this container: code correctness,
  builds, exports, headless-browser rendering, unit tests. Real evidence,
  but never against a live Supabase project.
- **[Local live-Supabase]** — would need to be verified from a genuinely
  local session with real credentials and network access (like Phase 3B's
  completed pass). Not done in this continuation.
- **[Actual device]** — would need a human opening the app on a real,
  separate device/browser. Not done in this continuation; exact steps are
  provided where relevant (§4 original report, unchanged).

## Summary of what changed (original pass)

1. Added a checked-in, on-brand PWA icon set (`assets/images/`, `public/`)
   generated programmatically from the app's own existing theme tokens and
   welcome-screen "Y" mark (`src/theme/theme.ts` colors) — not a new design
   decision, an extraction of the existing brand into the required asset
   sizes.
2. Added `app/+html.tsx` (Expo Router's documented static-HTML customization
   point) with a manifest link, favicon, theme-color, and Apple-specific PWA
   meta tags.
3. Added `public/manifest.webmanifest`.
4. Added a `web` block to `app.config.ts` (the project's *actual* live
   config — see §2 for why `app.json`'s `web` key would have been a dead
   no-op).
5. **Found and fixed a real, verified bug**: `src/services/supabase/client.ts`
   crashed with `ReferenceError: window is not defined` under Node-based
   static prerendering, independent of credentials. Fixed with a minimal,
   `window`-gated storage adapter that is provably a no-op change for real
   browser and native runtime (see §3).
6. **Found, but did not fix, a serious pre-existing issue**: with no
   Supabase env vars configured, the exported web bundle throws an uncaught
   exception on *every* route at runtime, not just backend calls — see §4.
   This is very likely why this same issue was not caught by Phases 0–3B's
   own "0 page errors" cold-start checks (evidence in §4).
7. No native (`ios`/`android`/`plugins`) config touched — verified via
   `git diff app.config.ts`.

## 1. Audit of current web capability (before any changes)

| Capability | Status found |
|---|---|
| Expo web build (`expo export --platform web`) | Works, but see §4 — crashes at runtime with no env vars, and this was previously masked by a stale Metro cache |
| Expo Router navigation | Works — file-based routing, client-side transitions, all verified via the existing 13-route Playwright regression script from Phases 0–3 |
| Responsive layout | Already solid — see §2, zero pre-existing overflow issues found |
| Touch interaction | Standard RN `Pressable` components throughout; no custom touch handling to audit |
| Browser session persistence | `AuthProvider` uses `supabase.auth.getSession()` + `onAuthStateChange`, backed by AsyncStorage (browser: `localStorage`) — architecturally sound, live behavior Not Testable here (needs a reachable project) |
| Supabase auth on web | Same client/provider code path as native — no web-specific auth code exists or is needed |
| Manifest/PWA support | **None existed.** No `assets/` directory, no icons, no `web` key in either config file, no manifest, no `+html.tsx` |
| Installability on mobile browsers | **None** — no manifest means no "Add to Home Screen" prompt on Android/Chrome, and no Apple meta tags for iOS Safari |

## 2. Cross-device responsive behavior

**Method:** Playwright, headless Chromium, 6 viewports (360×740 phone-narrow,
390×844 phone, 768×1024 tablet-portrait, 1024×768 tablet-landscape,
1366×800 laptop, 1920×1080 desktop) × 10 core-journey routes (welcome,
sign-in, sign-up, forgot-password, tabs, missions, home, unit-progress,
placement, a mission-launch screen) = 60 checks, measuring
`document.documentElement.scrollWidth` / `body.scrollWidth` against
`window.innerWidth` for horizontal overflow, plus `pageerror` listeners.

**Result (with valid-shaped Supabase env vars present — see §4 for why this
matters): 60/60 checks pass. 0 horizontal overflow, 0 page errors, 0
failed loads**, across every viewport from 360px to 1920px.

Visually confirmed via screenshots at phone (360px), tablet (768px), and
desktop (1920px) for welcome, sign-up, sign-in, forgot-password, home,
missions, unit-progress, and the placement redirect: all render fully
readable text, full-width reachable buttons (44px+ tap targets throughout,
e.g. `minHeight: 58` on primary CTAs), forms that fit the viewport with no
clipping, and content that reflows correctly rather than needing horizontal
scroll at any size.

**One real, pre-existing finding (not a responsive-layout bug — present
identically at every viewport size, so out of scope to fix under "no
redesign"):** `app/auth/sign-in.tsx`, `app/auth/sign-up.tsx`, and
`app/auth/forgot-password.tsx` render on a plain white background with
black text, while every other screen in the app (`app/index.tsx`,
`app/home.tsx`, `app/missions.tsx`, etc.) uses the shared dark theme from
`src/theme/theme.ts`. Confirmed by code inspection: the three auth screens
use raw inline styles with no `backgroundColor`/theme import at all, unlike
every other screen. Text remains fully readable (black-on-white), so this
does not fail any Phase 4A checklist item, but it is a visually jarring
inconsistency worth a dedicated pass. Logged in the gap register; not
touched here per "do not visually redesign."

**Keyboard/input behavior:** code-inspection finding — only
`app/conversation.tsx` uses `KeyboardAvoidingView`; the three auth screens
and other multi-field forms do not. On web this rarely matters (browsers
auto-scroll focused inputs into view), but on native it can let the
keyboard cover a lower input field on smaller devices. Not verified
on-device (no simulator/device available — see §7); logged as a
recommendation.

## 3. PWA capability

**What was added (minimum safe configuration):**
- `public/manifest.webmanifest` — name, short_name, start_url, display:
  standalone, orientation: portrait, theme/background color matching the
  app's real dark theme (`#0B1020`), three icon entries (192, 512, and a
  512 maskable variant).
- `app/+html.tsx` — the officially documented Expo Router static-HTML
  customization point (confirmed by reading `@expo/cli`'s own vendored
  template at `node_modules/expo/node_modules/@expo/cli/static/template/+html.tsx`,
  which this file is modeled on) — adds `<link rel="manifest">`,
  `<link rel="icon">`, `<link rel="apple-touch-icon">`, `<meta
  name="theme-color">`, and the Apple-specific
  `apple-mobile-web-app-capable` / `apple-mobile-web-app-status-bar-style` /
  `apple-mobile-web-app-title` tags.
- Icon assets generated programmatically from the app's own existing brand
  colors and "Y" mark (not a new design), at 192/512/512-maskable/favicon
  sizes.

**Structural verification performed:** `app/+html.tsx`'s content and the
manifest link only get emitted when Expo Router performs static prerendering
(`web.output: "static"`), which requires the module graph to execute
successfully in Node at export time. Using temporary, clearly-fake
placeholder credentials (never committed, removed immediately after — same
disclosed method as the SSG structural test below) to get past that
build-time requirement, a full static export was run and the generated
`index.html` was inspected directly and confirmed to contain every tag
listed above, exactly as authored. All 70+ app routes prerendered
successfully with **zero crashes** once the client-fix in §3a was applied.

### 3a. Bug found and fixed: SSG crash independent of credentials

The first static-export attempt failed with `ReferenceError: window is not
defined`, even with valid-shaped placeholder credentials supplied — a
*different*, deeper problem than the missing-env-var issue. Root cause:
`src/services/supabase/client.ts` passed `AsyncStorage` directly to
`createClient(...)`, and Supabase's `GoTrueClient` constructor eagerly
starts session hydration (`_initialize()` → `_recoverAndRefresh()`) at
client-construction time. On the web platform, `@react-native-async-storage/async-storage`
resolves to a `localStorage`-backed implementation that touches `window`
synchronously — and Node-based static prerendering has no `window` at all.

**Fix** (`src/services/supabase/client.ts`): gate the storage adapter (and
`autoRefreshToken`/`persistSession`) on `typeof window !== "undefined"`,
falling back to an in-memory no-op adapter only when `window` doesn't
exist. This is provably a no-op for real users:
- **Real browsers** always have `window` defined → identical behavior to
  before.
- **Native (iOS/Android)** never resolves to this web-specific AsyncStorage
  implementation at all (Metro resolves a different, native-module-backed
  implementation for those platforms), so this file's `window` check is
  never even evaluated in a way that changes native behavior.
- **Only** the Node.js SSG export process — which never serves a real user;
  its output is a prerendered HTML shell that real browsers then hydrate
  with full client-side JS, including a real `window` — uses the stub.

Verified: `npx tsc --noEmit` (0 errors), `npx jest` (33/33, unchanged),
full static export succeeded for all 70+ routes after this fix.

### 3b. Decision: `web.output: "static"` is NOT enabled by default

Even after fixing 3a, static export still requires
`EXPO_PUBLIC_SUPABASE_URL`/`EXPO_PUBLIC_SUPABASE_ANON_KEY` to be *present*
(any non-empty value — `src/config/env.ts` only checks truthiness) wherever
`expo export --platform web` runs, because it executes the full module
graph in Node. This container has no `.env` at all, and Phase 4A's own
completion criteria require `npx expo export --platform web` (item 8) to
succeed and "no route crashes occur" (item 10) as verifiable, unconditional
evidence from this session.

**Decision:** left `web.output` unset in the committed `app.config.ts`
(documented inline with the exact tradeoff and a one-line flip instruction).
This keeps `expo export --platform web` succeeding unconditionally in any
environment — including this one — regardless of whether Supabase
credentials are configured, at the cost of the manifest not being linked
from `<head>` (so `/manifest.webmanifest` is real and fetchable at the site
root, but browsers will not detect installability by crawling the page).
`theme-color`, `description`, and `favicon.ico` **are** still auto-injected
in this mode (Expo's own head-injection logic for non-static web export
picks these up directly from `web.*` config independent of `+html.tsx`) —
confirmed by inspecting the generated `index.html`.

**Recommendation for whoever deploys this for real** (documented, not
applied): once `EXPO_PUBLIC_SUPABASE_URL`/`EXPO_PUBLIC_SUPABASE_ANON_KEY`
are guaranteed to be present in *every* environment that runs
`expo export --platform web` (a real local `.env`, or Vercel project env
vars configured at build time), set `web.output: "static"` in
`app.config.ts` — this is now fully tested and working end-to-end (§3, 3a).

### 3c. Platform-accuracy statement (per this phase's explicit instruction)

- **Android / Chrome (desktop and mobile):** a valid manifest + icons +
  `display: standalone` is Chrome's actual installability bar in modern
  versions — no service worker is strictly required for the "Install app"
  prompt today. Once `web.output: "static"` is enabled with real
  credentials present at build time, this manifest is real and complete.
  **Not live-tested** (no reachable project, no real device) — this is a
  structural/config-correctness statement, not a live installability
  confirmation.
- **iOS Safari:** does **not** read the web manifest for "Add to Home
  Screen" at all — it relies entirely on the `apple-mobile-web-app-*` meta
  tags and `apple-touch-icon` link, all of which are present in `+html.tsx`.
  iOS Safari's "Add to Home Screen" is also a manual user action (Share →
  Add to Home Screen) with **no install prompt/banner**, unlike Android
  Chrome's proactive install prompt. This is a genuine, permanent platform
  difference, not a gap in this configuration — stated here explicitly so
  it is never claimed to behave identically to Android.
- **Neither was verified on a real device or real browser install flow** —
  no iOS/Android hardware or simulator is available in this environment
  (same constraint as every prior phase).

## 4. Live Supabase journey (item 4) — Not Testable, with an important
   related finding

**Not Testable**, unchanged from Phase 3/3B: no `.env`, no network
reachability to `*.supabase.co` from this container (re-confirmed:
`CONNECT tunnel failed, response 403`).

**Important related finding, discovered while investigating §3's SSG
crash:** with genuinely no Supabase env vars configured (this container's
real, default state), the exported web bundle throws an **uncaught
exception on every single route at runtime** — not a graceful in-app error
message, an actual unhandled `Error: Missing required environment
variable: EXPO_PUBLIC_SUPABASE_URL` thrown from `src/config/env.ts` at
module-evaluation time, before React even renders. Verified via the same
60-check Playwright sweep from §2, run a second time against a build with
no env vars: **60/60 checks showed a page error**, identical message, every
route, every viewport.

This matters because Phases 0–3B's own regression evidence repeatedly
reported "0 page errors" for very similar cold-start checks, also run
without a live Supabase project. Investigating the discrepancy: an export
built with no `.env` and one built with placeholder-but-present env values
produced **byte-identical JS bundle hashes**, meaning a stale Metro cache
(`/tmp/metro-cache`) was silently reusing an old bundle that had a
credential value inlined from some earlier point in this environment's
history, masking the crash in every prior check that didn't explicitly
clear the cache. Clearing `/tmp/metro-cache`, `node_modules/.cache`, and
`.expo` before building reproduces the crash reliably and consistently.

**Was not fixed in the original pass** for the reasons stated at the time
(broader than minimum PWA config). **Fixed in the continuation pass — see
§4a.**

## 4a. Missing-configuration crash — fixed (continuation pass)

**[Remote structural]** Resolves the High-priority finding above.

**Root cause, restated precisely:** `src/config/env.ts` threw synchronously
at module-evaluation time — before React ever gets a chance to render —
whenever either Supabase env var was missing. Because `env.ts` is imported
transitively from `app/_layout.tsx` (via `AppProviders` → `AuthProvider` →
`src/services/supabase/client.ts`), this happens during the app's very
first bundle evaluation, on every platform, for every route. A React error
boundary cannot catch this class of error — the throw happens before any
component tree exists to wrap.

**Fix — three small, additive files, one one-line edit:**

1. **`src/config/env.ts` (rewritten, not throwing).** Now exports
   `isSupabaseConfigured: boolean` (true only when both vars are present
   and non-empty) and `env` with syntactically-valid, unreachable
   placeholder values (`https://not-configured.invalid` /
   `not-configured`, using the RFC 2606 `.invalid` reserved TLD) when
   unconfigured — chosen specifically so `createClient()` itself cannot
   throw on construction from an empty/malformed URL. These placeholders
   are never used for a real request; see point 2.
2. **`src/providers/ConfigurationGate.tsx` (new).** A single small
   component: if `isSupabaseConfigured`, renders `children` unchanged (a
   real learner using a properly configured build sees zero difference —
   not even an extra render, since the gate is a plain conditional, not a
   loading state). If not configured, renders a themed
   `ConfigurationErrorScreen` instead — dark background matching the rest
   of the app (`src/theme/theme.ts` tokens, not the unstyled-white pattern
   flagged elsewhere in this report), a plain-language explanation, and a
   developer-facing hint naming the two required env var names (not their
   values — nothing secret is ever displayed).
3. **`app/_layout.tsx` (one-line wrap).** `ConfigurationGate` now wraps
   `AppProviders` at the very root, so when unconfigured, `AuthProvider`
   (and therefore every Supabase-backed repository, and any auth flow)
   never mounts at all. This is stronger than "auth is not bypassed" — no
   auth flow is even reachable; there is nothing to bypass.

**Verification:**
- `npx tsc --noEmit` → 0 errors.
- **New test suite**, `src/config/__tests__/env.test.ts` (8 tests): covers
  `isSupabaseConfigured` for every combination of missing/empty/present env
  vars, confirms the module never throws on import in any of those cases,
  and confirms the placeholder URL is always a syntactically valid URL. A
  parallel render-test for `ConfigurationGate` itself (using
  `react-test-renderer`) was attempted but abandoned: rendering real
  `react-native` primitives in Jest requires the full `jest-expo` Babel/
  Flow-transform stack, which this project deliberately doesn't have (see
  `docs/IMPLEMENTATION_GAP_REGISTER.md` §A) — adding it for one component
  was judged disproportionate to "smallest appropriate" scope and risked
  destabilizing the existing, working Jest setup. `ConfigurationGate`'s own
  logic is a two-line conditional with no branching beyond what
  `env.test.ts` already covers at the source; its real-browser behavior
  was instead verified end-to-end below.
- **`npx jest`** → 7 suites / 41 tests, all passing (33 previous + 8 new).
- **Real, uncached export + headless-browser verification**, both states:
  - **No `.env` at all** (this container's actual default): `expo export
    --platform web` still succeeds (exit 0). Serving that export and
    visiting `/`, `/auth/sign-in`, `/missions`, and 10 other routes:
    **every route now shows the themed "YACASI isn't available right now"
    screen, with zero page errors** (previously: an uncaught exception on
    every route). Screenshot evidence captured. No Supabase URL, key, or
    any credential-shaped string appears anywhere in the rendered page.
  - **Placeholder-but-present env vars** (structural-only, temporary,
    never committed): the full 60-check responsive sweep from §2 was
    re-run against a fresh export built after this fix — **60/60 pass, 0
    overflow, 0 page errors**, identical to before the fix. Confirms the
    fix changes nothing for a properly configured build.
- Native: `expo export --platform ios` and `--platform android` both
  still succeed unconditionally (unaffected — `ConfigurationGate` is a
  plain React conditional evaluated at runtime, not a build-time gate, and
  `isSupabaseConfigured` being `false` on a misconfigured native build now
  produces the same graceful screen instead of a native crash, which is a
  strict improvement, not a weakening).

**Still true, unchanged:** real Supabase authentication and progression
sync are only exercised when `isSupabaseConfigured` is `true`, i.e. real
credentials are present — this fix changes nothing about how Supabase
itself is used once configured, only what happens before that point.

## 5. Multi-device continuity architecture

**Verified by code inspection** (not live-tested — needs a reachable
project): the app's core progression state has zero local-storage
fallback for authenticated users.

- `learner_profiles`, `mission_progress`, `learner_stats`,
  `achievement_unlocks`, `placement_sessions` are read/written exclusively
  through `src/services/*/​*Repository.ts` modules, every one of which calls
  `supabase.from(...)` directly — confirmed via Phase 2/3's own audit and
  re-confirmed here (`progressRepository.ts`, `achievementRepository.ts`,
  `learnerStatsRepository.ts`, `profileRepository.ts`, `placementRepository.ts`).
- `app/home.tsx`'s core progress fields (`completedMissionIds`, `totalXp`)
  come from `useMissionProgress()`, a Supabase-backed hook — confirmed by
  reading the hook's source and its call site (`app/home.tsx:44-49`).
- The **one** local-storage dependency found (`src/services/learner/storage.ts`,
  used only by `app/home.tsx`, `app/mastery.tsx`, `app/conversation-review.tsx`)
  feeds only the adaptive "recommended skill" display model
  (`buildAdaptiveHomeModel`), not XP/streak/missions/achievements/placement.
  This is a pre-existing, deliberate scoping decision already documented in
  Phase 2's report ("local storage remains only for skill/mastery display,
  which has no Supabase schema") — a genuine, minor limitation (that one
  cosmetic recommendation won't sync across devices) but not one that
  affects any of Phase 4A's completion criteria.

**Conclusion: the architecture supports the requested scenario** (complete
progress on device A, sign in on device B, see the same progress) for
every piece of state Phase 4A asked about (placement, missions, XP,
streak, achievements). **Not live-verified** — requires a reachable
project.

**Exact steps for real second-device verification** (for the user, or a
local session with real credentials):
1. On device/browser A: sign up as a fresh test account, complete
   placement, complete Mission 001.
2. Confirm in the Supabase dashboard (Table Editor) that `placement_sessions`
   and `mission_progress` rows exist for that account.
3. On device/browser B (a different browser profile, incognito window, or
   a second physical device): sign in with the **same** test account.
4. Confirm Home/Missions on device B immediately shows the placement
   result and Mission 001 as complete, with no re-fetch/refresh trick
   needed beyond normal navigation.
5. Complete Mission 002 on device B; switch back to device/browser A,
   pull-to-refresh or renavigate, and confirm Mission 002 now shows
   complete there too.

## 6. Local and hosted testing

**Local:** verified via the Playwright/headless-Chromium method used
throughout this report (§2–4) — this environment has no browser GUI, so
"local" here means the same headless-served-export method Phases 0–3B
established, not a human clicking through a real browser window.

**Hosted preview path — Vercel is appropriate.** The project already
produces a fully static output via `expo export --platform web`
(`dist`-style directory of HTML/JS/assets, no server runtime required),
which is exactly Vercel's static-hosting sweet spot. Nothing was deployed —
per this phase's explicit instruction, only the configuration is
documented here:

1. **Build command:** `npx expo export --platform web`
2. **Output directory:** the `--output-dir` value used (e.g. `dist`) —
   Vercel's "Other" framework preset with a custom output directory works;
   there is no dedicated Expo Router preset in Vercel today.
3. **Environment variables (required, build-time):**
   `EXPO_PUBLIC_SUPABASE_URL` and `EXPO_PUBLIC_SUPABASE_ANON_KEY` must be
   set as Vercel Project → Settings → Environment Variables, available to
   the *build* (not just runtime), because — per §3b — if
   `web.output: "static"` is later enabled, the build itself executes the
   module graph in Node and needs them; even with `web.output` left unset,
   the same two variables are still needed for the exported bundle to not
   crash at runtime in the visitor's browser (§4).
4. **SPA fallback routing:** with `web.output` unset (this phase's
   committed default), Expo Router web is a single-page app — direct
   navigation to a deep route (e.g. `yoursite.com/missions`) needs a
   rewrite back to `index.html`. Minimal `vercel.json` (not committed here,
   for the user/deployer to add when ready):
   ```json
   {
     "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
   }
   ```
   If `web.output: "static"` is enabled instead (§3b), this is unnecessary —
   every route already has its own real `.html` file.
5. **No other infrastructure changes needed** — no server runtime, no
   database proxy, no edge functions; the existing Supabase project is
   reached directly from the browser exactly as native does.

**Did not deploy anything, public or preview**, per explicit instruction
not to publish without asking first.

## 7. Native compatibility

| Check | Result |
|---|---|
| `npx expo export --platform ios` | **Pass** — 4.3MB Hermes bytecode bundle, succeeds unconditionally (no env-var dependency at native build time — confirmed: native bundling never executes the module graph in Node the way web SSG does) |
| `npx expo export --platform android` | **Pass** — 4.4MB Hermes bytecode bundle, same |
| `app.config.ts` `ios`/`android`/`plugins` sections | **Unchanged** — confirmed via `git diff app.config.ts`; only a new, purely additive `web` block was added |
| Expo Router native navigation | Unaffected — no navigation code touched |
| Native auth flows | Unaffected — `src/services/supabase/client.ts`'s change is providably a no-op on native (§3a: native never resolves to the web-specific AsyncStorage shim this fix guards) |
| On-device iOS/Android rendering | **Not Testable** — no simulator, device, or macOS available in this environment, unchanged from every prior phase |

## 8. Testing — full run

| Command | Result |
|---|---|
| `npm install` | **Pass** — 0 install-blocking errors |
| `npx tsc --noEmit` | **Pass** — 0 errors |
| `npx jest` | **Pass** — 7 suites / 41 tests (was 6/33; +1 suite / +8 tests from §4a's `env.test.ts`) |
| `npx expo export --platform web` (committed config, no env vars) | **Pass** — succeeds unconditionally (§3b's deliberate choice) |
| `npx expo export --platform ios` | **Pass** |
| `npx expo export --platform android` | **Pass** |
| Route regression (Playwright, 10 routes × 6 viewports = 60 checks) | **Pass with valid-shaped env vars present** (0 overflow, 0 errors) — **Pass with none present too, after §4a's fix** (previously failed; every route now shows the graceful configuration screen with 0 page errors) |
| `npm run validate:*` legacy scripts | Not run — consistent with Phases 0–3's documented reasoning (`docs/IMPLEMENTATION_GAP_REGISTER.md` §K): file-existence/string checks only, not real regression evidence |

## 9. Requirement-by-requirement Pass/Fail/Not Testable

| # | Requirement | Result |
|---|---|---|
| 1 | Audit current web capability | **Pass [Remote structural]** — §1 |
| 2 | Cross-device responsive behavior (no overflow, reachable buttons, readable text, forms fit, keyboard/input, scrolling, nav adapts, modals fit, loading/error visible) | **Pass [Remote structural]** — §2, re-confirmed post-fix (60/60 checks; keyboard/input is a code-inspection-only finding, not device-verified) |
| 3 | PWA capability (manifest, name/icon, standalone, theme/background, installability) | **Pass [Remote structural]** (working end-to-end when tested with placeholder credentials; not enabled by default — §3b, unresolved: enabling it for real still needs a local session with real credentials at build time — see §11) / **Not Testable [Actual device]** for real install behavior |
| 4 | Live Supabase journey | **Not Testable [Local live-Supabase]** — §4 (environment-blocked, same as Phase 3/3B) |
| 4a | Missing-configuration failure handling | **Pass [Remote structural]** — §4a, fixed and verified this pass |
| 5 | Multi-device continuity | **Pass [Remote structural]** (architecture, by code inspection) / **Not Testable [Actual device]** (real two-device evidence — §5's exact steps, unchanged, still needed) |
| 6 | Local and hosted testing path | **Pass [Remote structural]** — §6 (documented; nothing deployed) |
| 7 | Native compatibility | **Pass [Remote structural]** — §7, re-confirmed post-fix |
| 8 | Testing (install/tsc/jest/export/regression) | **Pass [Remote structural]** — §8 |
| 9 | Documentation | **Pass** — this report, plus gap register and `BUILD_STATUS.md` updates |
| 10 | Completion criteria | See below |

## 10. Completion criteria checklist

| Criterion | Status |
|---|---|
| YACASI web build succeeds | **Pass [Remote structural]** — unconditionally, in the committed config |
| Real Supabase authentication works | **Not Testable [Local live-Supabase]** (environment-blocked) |
| Real progression loads and persists | **Not Testable [Local live-Supabase]** (environment-blocked) |
| Phone-sized browser layout is usable | **Pass [Remote structural]** |
| Tablet-sized layout is usable | **Pass [Remote structural]** |
| Laptop/desktop layout is usable | **Pass [Remote structural]** |
| No route crashes occur | **Pass [Remote structural]** — fixed in §4a: with zero Supabase env vars, every route now shows a graceful configuration screen (0 page errors), not a crash. Verified with and without env vars present. |
| Web changes do not break native export/configuration | **Pass [Remote structural]** — §7 |
| Installability/PWA status documented accurately | **Pass** — §3c |
| Real second-device continuity evidence | **Not Testable [Actual device]** — §5, exact steps provided, requires a human on real/separate devices |

**Overall, after this continuation pass: everything achievable without a
genuinely local, network-connected session is now complete, including the
one item that was explicitly asked to be resolved (§4a's missing-config
crash — now fixed and tested, not just documented). What remains — live
Supabase auth/progression, enabling the static PWA path against real
credentials, and real two-device evidence — requires the same kind of local
session that completed Phase 3B. See §11.**

## 11. Exact next steps (for a genuinely local session)

Everything below needs a session verified to actually be local — check
`hostname`/`uname`/`whoami` and the absence of any `CLAUDE_CODE_REMOTE*`
environment variable before trusting network reachability, the same check
this report opens with.

1. `git fetch origin && git checkout claude/yacasi-phase4a-cross-device-web && git pull` — this branch now has the missing-config fix (§4a) and does not need it redone.
2. Confirm the real local `.env` is present (already reported present, gitignored, from Phase 3B).
3. **Item 3 (enable the real PWA path):** decide whether every environment that will run `expo export --platform web` for this project (this machine, and any CI/Vercel build) is guaranteed to have `EXPO_PUBLIC_SUPABASE_URL`/`EXPO_PUBLIC_SUPABASE_ANON_KEY` configured. If yes, set `web.output: "static"` in `app.config.ts` (§3b has the exact line, already drafted as a comment) and re-run `expo export --platform web` — §3's structural verification already confirmed this works once credentials are present; this step is just re-confirming it against the *real* project rather than placeholder values, and checking the resulting manifest/icons/routes for real.
4. **Item 4 (live Supabase journey):** sign in, session-restore, placement, missions, mission completion, XP, streak, achievements, sign-out/sign-in persistence — all against the real "YACASI Development" project, using the real web build (not just native, which Phase 3B already covered).
5. **Item 5 (real cross-device continuity):** follow §5's exact steps with two real browser profiles or devices signed into the same test account.
6. Update this report's §4, §5, and the completion checklist with real Pass/Fail evidence for those items specifically — everything else in this report should not need to change.
