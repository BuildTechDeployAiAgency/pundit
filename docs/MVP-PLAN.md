# Pundit — MVP Build Blueprint

> **Converged master plan.** Synthesizes the three team deliverables into one buildable spec:
> [`MOBILE-UX.md`](./MOBILE-UX.md) · [`MARKET.md`](./MARKET.md) · [`BRAND.md`](./BRAND.md) (+ assets in [`brand/`](./brand/)).
> Goal: **MVP shareable with friends over the web now → fast path to the App Store.**
> Stack: **Expo (Expo Router + react-native-web)** = one codebase → web (Vercel) + iOS/Android (EAS). Backend: **Supabase**.

---

## 0. Why this build (context)

Pundit is a single in-memory React/Vite SPA with one demo pool. Three forces make now the moment to ship a real app:

1. **Market window (MARKET.md):** WC 2026 is the biggest pool event in history ($50–60B handle, US soil). The incumbent (Splash Inc., which swallowed RunYourPool + OfficeFootballPool) is **actively alienating its base** with surprise per-entry fees and a hated migration — *"We run a 2000-person NFL pool… RUN AWAY from Splash."* Organized commissioners are shopping for an alternative **this season**.
2. **Validated thesis:** users literally build their own apps to get custom scoring — *"I built a free World Cup predictor app because I wanted fully custom rules."* No incumbent offers an arbitrary house-rules engine. Pundit's "pool = data, not code" is purpose-built for exactly this.
3. **Tech readiness:** the scoring engine (`scoring.js`) + config shape are pure, platform-agnostic JS → ship to React Native **unchanged**. Only the UI (`App.jsx`, 262 ln, inline styles) and the data *source* (static file → Supabase) change.

**Positioning:** *Pundit — run any sports pool, by your rules. The spreadsheet-killer for custom prediction pools.* Tagline: **"Call it."** (brand) / *"Run the pool. Skip the spreadsheet."* (market).

---

## 1. MVP scope — the ruthless cut

> **Multi-tenant is foundational (decided — see [`BETA-FEEDBACK.md`](./BETA-FEEDBACK.md)).** Pundit is not a single WC2026 app — the engine is the reusable core and **any admin can spin up their own named pool** running the same engine with their own roster/context/rules (config-as-data). Build tenant-scoped from day one; the demo WC pool is just the first tenant.

The MVP's only job: prove **a commissioner can spin up a configurable pool + friends join frictionlessly + reliable live mobile standings**. **Not** money custody, **not** auto-fixtures.

**MUST ship (from MARKET §6 + MOBILE-UX screens + beta feedback):**
- Magic-link auth + **create/join pool by invite code** (zero-friction onboarding).
- **Commissioner "Create pool" (multi-tenant core — promoted from stub).** Admin names the pool, picks sport, and its rules/scoring/roster load as that tenant's `config`. Every spun-up pool runs the shared engine. *(Roadmap items 2 + 4 pulled forward.)*
- **Supabase persistence** — `results` is the one mutable table; everything else seeds from config/DB.
- **Config scoring engine intact** — ordered tiers, custom `test()`, `adjustments`, tiebreak (points → exact hits → seed). *This is the product.*
- **Fast, reliable mobile leaderboard + all-games grid** with **sticky player column, no horizontal-scroll** (the #1 incumbent UX failure).
- **Live realtime board** — commissioner enters result → everyone's standings reorder live.
- Player view + human-readable **Rules** sheet (driven off the `rules` config object, unchanged).
- **"Who's paid" tracker** — commissioner toggles paid/unpaid against the pot. No money movement. (Cheapest fix for the #1 commissioner pain.)
- Honest **no-surprise-fees** social tier (the explicit anti-RunYourPool).

**Explicitly OUT (WON'T — MARKET §6):** real-money custody/payouts/DFS, live odds/sportsbook, AI predictions. Pundit *tracks* the pot; the group *owns* it → sidesteps the gambling-trust + regulatory minefield.

**Demo pool for launch:** the existing 27-player / 72-game / $3,900 WC2026 pool — rebranded **"Pundit World Cup 2026 pool"** (see §5 rebrand). Predictions are pre-seeded from config; live pick-*entry* before kickoff is v2 (reuses `<ScoreStepper>`).

**Branding:** the Pundit brand built in `BRAND.md` (name, violet/cyan, logo, type) **stays as-is**. The only brand work is stripping the "Fadi" *personal name* from data/copy (§5) — the product brand is unchanged.

---

## 1A. Campaign templates (added — the create-pool scaffold)

When a registered user creates a campaign, they pick **what kind of competition they're punditing about** → a **template** seeds the new tenant's `config` (scoring tiers, rules text, fixture/round structure, prize-shape) so they're not starting from a blank config.

- **A template = a starter `config` factory** (meta + scoring `tiers` + `rules` + game/round structure) **minus** the tenant-specific roster, predictions, and results. It's data, not code — the engine runs it unchanged.
- **First template = "World Cup style"** — derived from the current `wc2026` config: group stage + knockout, `exact`/`result` tiers, bonus + Final-4 champion-pick rules. This is the base we already have.
- **Later templates** (fast-follow): generic league season, single-elimination bracket, pick'em/survivor, custom blank. Each is just another template config file.
- **Architecture:** a `templates/` registry parallel to `data/competitions/` — `getTemplate(id) → config skeleton`. `Create pool` flow: pick template → name it → (MVP) clone the WC structure; (later) edit fixtures/scoring in a guided form. Stored as the tenant's `pools.config` jsonb.
- **MVP scope:** ship the **World Cup template** wired into `Create pool` (clone-and-name). The template *picker UI* + additional sport templates are fast-follow — but build the `templates` registry seam now so adding one is a file.

---

## 2. Final screen list (MOBILE-UX ∩ BRAND ∩ MARKET-priority)

4 bottom tabs + stacks (Expo Router). Brand visual system (dark-first, violet `#8b5cf6` + cyan `#22d3ee` spark, Space Grotesk display / Inter body) applied throughout.

| Screen | Route | MVP? | Notes |
|---|---|---|---|
| Welcome / magic-link auth | `(auth)/welcome`,`magic-link`,`verify` | ✅ | Supabase `signInWithOtp`. Tagline "Call it." |
| Join pool (code / deep link) | `(onboarding)/join` | ✅ | 6-char segmented code; preview sheet before confirm |
| **Create pool (commissioner)** | `(onboarding)/create` | ✅ **core** | Name + sport + rules/roster → writes a new tenant `pools` row (`config` jsonb) + invite code. Multi-tenant foundation, not a stub. |
| Profile setup (first run) | `(onboarding)/profile-setup` | ✅ | display name + avatar |
| **Standings (home)** | `(app)/(standings)/index` | ✅ | your-rank **hero card** + `FlatList` board + podium; realtime reorder |
| Player Card | `(app)/(standings)/player/[id]` | ✅ | "vs you" diff; pushed from board row |
| **Games / Fixtures** | `(app)/(games)/index` | ✅ | sticky player context, filter chips, `<PointsPill>` |
| Game detail + score entry | `(app)/(games)/[n]` | ✅ | `<ScoreStepper>` for commissioner; optimistic save |
| My Picks | `(app)/(picks)/index` | ✅ | personal scorecard, stat tiles |
| Profile / Settings | `(app)/(profile)/index` | ✅ | pool switcher, notif toggles, sign out |
| Pool info / Rules + **Who's-paid** | `(app)/(profile)/pool` (sheet) | ✅ | rules from config; invite share; paid tracker |

**Component contract (MOBILE-UX §4):** the three web-only patterns MUST be replaced — `<table>` → `FlatList`/`SectionList`; 34px `<input>` → `<ScoreStepper>` (also fixes 44pt a11y tap target); all inline `style={{}}` → `StyleSheet` + `theme.ts` tokens. **`scoring.js` ships unchanged.**

---

## 3. Expo migration steps

1. **Scaffold** a new Expo Router (TypeScript) app: `npx create-expo-app@latest pundit-app -t` → Expo Router tabs template. Add `react-native-web` for web export. (Decide: new `app/` dir alongside current `pundit/`, or fresh repo dir — recommend a sibling `pundit-mobile/` so the Vite app stays runnable until parity.)
2. **Port the engine + data verbatim:** copy `pundit/src/lib/scoring.js` → `lib/scoring.ts` (add types, zero logic change). Copy `pundit/src/data/` competition config shape; results will come from Supabase, the rest seeds from config initially.
3. **Theme layer:** create `theme.ts` + `typography.ts` from BRAND.md copy-paste tokens (already RN-shaped: `colors`, `gradients`, `fonts`, `type`). Install fonts: `npx expo install @expo-google-fonts/space-grotesk @expo-google-fonts/inter expo-font expo-linear-gradient expo-haptics`.
4. **Build screens** per §2 / MOBILE-UX §3 wireframes. Shared components: `<RankHero>`, `<Podium>`, `<StandingRow>`, `<GameRow>`, `<GroupBadge>` (move `GROUP_COLORS` into theme), `<PointsPill>`, `<ScoreStepper>`, `<StatTile>`, `<RuleRow>`.
5. **Wire Supabase** (§4) — auth gate in root `_layout`, queries + realtime, optimistic results writes with rollback (MOBILE-UX Flow B).
6. **Web export → Vercel:** `npx expo export -p web` → deploy `dist/` to Vercel for the friends MVP link.
7. **Native → stores:** `eas build` (§6).

---

## 4. Supabase schema (sketch)

```
profiles        ( id=auth.uid, display_name, avatar_url )
pools           ( id, name, sport, invite_code UNIQUE, pot_cents, commissioner_id,
                  config jsonb,           -- meta/games/scoring/rules seed (the "pool = data")
                  created_at )
pool_members    ( pool_id, user_id, player_index, joined_at, paid bool default false,
                  PRIMARY KEY (pool_id, user_id) )   -- player_index = roster order basis
predictions     ( pool_id, game_no, user_id, home int, away int,
                  PRIMARY KEY (pool_id, game_no, user_id) )  -- seeded from config for demo
results         ( pool_id, game_no, home int, away int, entered_by, updated_at,
                  PRIMARY KEY (pool_id, game_no) )   -- THE one mutable table; realtime source
```

- **Realtime:** subscribe to `results` filtered by `pool_id`. On change → recompute `buildStandings` client-side → animate.
- **Auth:** magic-link (`signInWithOtp`). **RLS:** members read their pool's rows; only `commissioner_id` writes `results`; users write only their own `predictions`/`paid` is commissioner-only.
- **"Who's paid":** just the `pool_members.paid` boolean toggled by commissioner — no money movement (MVP).
- `scoring.adjustments` / `tiebreakSeed` live inside `pools.config` jsonb; engine reads them unchanged. (Manual bonuses like the beta's "+1" propagate live via realtime — fixes BETA-FEEDBACK E1, the showed-15-vs-16 sync bug.)
- **Multi-tenant from day one:** every table is keyed by `pool_id`; all reads + RLS are `pool_id`-scoped. `Create pool` inserts a new `pools` tenant row (its `config` jsonb holds meta/games/scoring/rules/roster). One engine, N tenants — adding a pool is a row, not a deploy.

---

## 5. Rebrand checklist (Pundit only — no personal names)

Both teams flagged residual personal-name references. Strip during build:
- Rename `pundit/src/data/competitions/wc2026-fadi.js` → `wc2026.js`; update `data/index.js` registry id + `defaultCompetitionId`.
- Scrub `meta.name` / `meta.highlightPlayer` / any rule copy of personal names → generic "Pundit World Cup 2026 pool."
- **`rules.credit`** currently carries a personal-name credit line (flagged by MobileUX) → replace with *"Pundit · house rules set by the commissioner."*
- De-Fadi prose in `CLAUDE.md` + `README.md` ("Fadi's World Cup Pool 2026" → "Pundit World Cup 2026 pool").
- Leave root dead duplicates (`scoring.js`, `wc2026-fadi.js`) untouched — unimported scaffolding.

---

## 6. App Store path

1. **Web first (this week):** `expo export -p web` → Vercel → share link with friends. Validates the whole flow with zero store friction.
2. **Internal native testing:** `eas build --profile preview` → TestFlight (iOS) + Play internal testing (Android). Add `app.json` (name "Pundit", bundle id, icons from `brand/app-icon-candidate-01.png` → 1024², Android adaptive = `logo-master-mark.svg` foreground over `#0a0e1a`).
3. **Store submission:** `eas submit`. Review-risk note: Pundit is a **free social pool tracker, no real-money custody** → avoids the gambling-review gauntlet entirely (a deliberate scope choice, MARKET §6 WON'T).

---

## 7. Phased timeline

| Phase | Output | Rough effort |
|---|---|---|
| **P1 — Scaffold + theme + engine port** ✅ DONE | Expo app in `pundit-mobile/` (SDK 52, Router, pnpm). Engine→`lib/scoring.ts`, theme from BRAND, rebranded `wc2026` config, **template seam** (`world-cup`), 4 tabs. Typechecks + web-exports + renders (verified in browser). | done |
| **P3 backend — Supabase provisioned** ✅ DONE | "Pundit App" project linked via CLI; multi-tenant migration pushed; types + client wired; `.env` set. | done |
| **P2 — Screens (Standings/Games/Picks/Player/Rules)** | All read-only screens from config, native components | 3–4 days |
| **P3 — Supabase (auth, create/join-by-code, results persistence + realtime)** | Commissioner spins up a tenant pool; friends join; live shared board | 3–5 days |
| **P4 — Polish + who's-paid + web deploy** | Optimistic UI, haptics, pull-to-refresh, per-page titles (D3), Vercel web link | 2–3 days |
| **P5 — EAS build → TestFlight / Play internal** | Installable native builds | 2–3 days + review |

**Flagship engine feature (beta-driven, post-P3 — BETA-FEEDBACK A1/A2):**
- **What-if + Simulation.** Per-match hypothetical (enter a score → live count of 3s/5s) and a future-results simulator (set upcoming results → projected standings / "can I still catch up?"). Built on `scoreOne`/`buildStandings` over a hypothetical `results` overlay → **every tenant pool inherits it**. This is the dynamic-analysis edge MARKET.md flagged and V34 is chasing.

**Fast-follow (post-MVP):** Previous/Today/Future match split (B1) + knockout bracket (B2) + team flags (D1); then MARKET SHOULD — pick reminders/notifications, in-pool trash-talk board, shareable standings image, richer commissioner-setup form.

---

## 8. Risks

- **"Configurable" → "complex."** Commissioner setup must feel like a friendly form, not a config file. The MVP `create` flow ships a *guided form* over a constrained config (name, sport, scoring tiers, roster) — full arbitrary-rule editing is fast-follow. Seed the demo WC pool from config as the reference tenant.
- **Game-day load / reliability** is itself a differentiator (incumbents fail it) — test the standings realtime path under concurrent members early.
- **Network effects favor incumbents** → win the WC-2026 custom-pool beachhead + poach disaffected Splash/RYP commissioners before broadening.
- **Never touch real money in MVP** — it inherits the trust + regulatory burden Pundit is deliberately avoiding.

---

## 9. Verification (end-to-end)

- `expo start` → app boots, themed (violet/cyan, Space Grotesk/Inter), demo pool standings render from ported `scoring.js` (parity with current web board).
- Two devices, one pool: device A (commissioner) enters a result → device B's Standings reorders **live** within ~1s; B feels a haptic if its rank moved.
- Join flow: fresh email → magic link → join-by-code → lands on Standings in < 30s.
- Reload persists results (Supabase), unlike the current in-memory app.
- `grep -ri "fadi"` across the app + docs returns **zero** product-surface hits.
- `expo export -p web` deploys to Vercel; link opens and works on a phone browser.
