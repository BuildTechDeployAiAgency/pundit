# Pundit — Mobile UX Design Spec

> Target platform: **Expo (Expo Router + react-native-web)** — one codebase, one app shipped to **web** (friends, today) and **iOS/Android** (App Store, next). Backend: **Supabase** (auth, shared pools, invite codes, realtime leaderboard).
>
> This spec reconciles the current React/Vite SPA (`pundit/src/App.jsx`, 4 web tabs, all inline styles, dark theme) into a native-feeling mobile app. It is buildable: every screen maps to Expo Router routes and RN components, and every data point traces back to the existing competition config shape (`meta / players / games / results / scoring / rules`) and the pure scoring engine (`scoring.js`).
>
> **Brand:** the product is **Pundit**. The demo pool is the generic **"Pundit World Cup 2026 pool."** No personal names anywhere in the product surface. Final palette is owned by the **Branding team** — this doc defines color *roles*, not hex.

---

## 1. UX Principles

Five principles, each grounded in how the reference apps actually behave.

1. **Glanceable first, deep on demand.** The home screen must answer "where am I, who's winning, what's next" in under two seconds without scrolling. Sleeper's mobile-first component library is explicitly tuned for "high-pressure, glance-and-go" moments (live drafts, deadlines); we copy that altitude. The current web app buries your rank in a header chip and your standing in a wide table — on mobile, *your* rank/points/delta becomes the hero, and the full table is one scroll down.

2. **The pool is the social object — make it feel alive.** Fantasy users in 2026 "expect a social experience that feels alive," not just a static board (Sleeper). Pundit's edge is the private friend pool, so every screen leans into *who* (avatars, "you vs them" diffs, contrarian call-outs, movement arrows) over abstract numbers. Realtime is not a feature flag — it is the product: when the commissioner enters a result, every member's board animates live (Supabase realtime).

3. **One-tap entry, zero-friction join.** Dabble's onboarding wins by *removing* account-creation friction (autofill, fast verification). We mirror that: magic-link auth (no password), join-by-code or deep link that drops you straight into the pool (Soccer Pool PRO / Splash Sports invite-link pattern). A friend should go from shared link to seeing the leaderboard in under 30 seconds.

4. **Predicting is a game, not a form.** Score entry and prediction entry should feel like tapping a stepper, not filling a spreadsheet. Big tap targets, haptic confirmation on each change, optimistic save. The current app's tiny 34px number inputs are a desktop artifact — replaced with steppers/score-wheels sized for thumbs.

5. **Familiar skeleton, polished surface.** "The best apps build on familiar patterns and polish them" (2026 mobile UX consensus). Bottom-tab nav, pull-to-refresh, swipe-back, native sheets — nothing users have to learn. Novelty lives in the *content* (the scoring drama), not the navigation.

---

## 2. Information Architecture & Navigation Map

### Reconciling the 4 web tabs

| Current web tab | Mobile home |
|---|---|
| Leaderboard | **Standings tab** (home) — your rank hero + full board |
| All Games | **Games tab** — fixtures list; tap a game → detail/score-entry |
| Player View | **Not a tab.** Becomes a *Player Card* screen pushed from tapping any name on the Standings board (and your own card lives under Profile) |
| Rules | Demoted from a tab into the **Pool sheet** (pool info/rules/prizes), reachable from the header. Rarely-visited reference content does not deserve a permanent tab slot. |

This frees the bottom bar for what mobile users actually do repeatedly: check standings, look at games, make/track their own picks, and manage their account.

### Bottom tabs (4) + stacks

Expo Router file tree:

```
app/
├─ _layout.tsx                 # root stack; auth gate + theme provider
├─ index.tsx                   # redirect → (auth) or (app)
│
├─ (auth)/                     # unauthenticated stack
│  ├─ _layout.tsx
│  ├─ welcome.tsx              # value prop + "Continue with email"
│  ├─ magic-link.tsx           # email entry → "check your inbox"
│  └─ verify.tsx               # deep-link landing for the magic link
│
├─ (onboarding)/
│  ├─ join.tsx                 # enter invite code  (also deep-link target)
│  ├─ create.tsx               # create a pool (commissioner)
│  └─ profile-setup.tsx        # display name + avatar (first run only)
│
└─ (app)/                      # authenticated app — bottom tabs
   ├─ _layout.tsx              # <Tabs>; pool switcher in header
   │
   ├─ (standings)/
   │  ├─ index.tsx             # HOME — your-rank hero + leaderboard
   │  └─ player/[id].tsx       # Player Card (pushed from a board row)
   │
   ├─ (games)/
   │  ├─ index.tsx             # fixtures list (grouped, filterable)
   │  └─ [n].tsx               # Game detail + score entry (commissioner)
   │
   ├─ (picks)/
   │  └─ index.tsx             # My Predictions (your picks + live points)
   │
   └─ (profile)/
      ├─ index.tsx             # Profile / settings / pools / sign out
      └─ pool.tsx              # Pool info: rules, prizes, members  (modal sheet)
```

Tab bar (4 icons): **Standings** · **Games** · **My Picks** · **Profile**.

Modally presented (native sheet, not a tab): **Pool info/Rules**, **Score-entry editor**, **Invite/Share**, **Pool switcher**.

```
┌─────────────────────────────────────┐
│  Pundit ▾ WC 2026 pool        ⚙︎ 🔔  │  ← header: tap title = pool switcher
├─────────────────────────────────────┤
│                                     │
│            (screen body)            │
│                                     │
├─────────────────────────────────────┤
│  🏆        ⚽        ✓        👤     │  ← bottom tabs
│ Standings Games  My Picks Profile   │
└─────────────────────────────────────┘
```

---

## 3. Screen-by-Screen Spec

Legend for states: **E** = empty, **L** = loading, **R** = error.

### 3.1 Welcome / Auth (magic-link)

**Purpose:** zero-friction, passwordless entry.
**Components:** brand lockup, one-line value prop, single primary button, email `TextInput`, status text.
**Data:** none until email submitted → Supabase `signInWithOtp({ email })`.
**Primary action:** "Continue with email" → magic-link screen.

```
┌─────────────────────────────┐
│                             │
│          PUNDIT             │
│   Run the pool. Win the     │
│   bragging rights.          │
│                             │
│  ┌───────────────────────┐  │
│  │ you@email.com         │  │
│  └───────────────────────┘  │
│  ┌───────────────────────┐  │
│  │   Continue with email │  │  ← primary, full-width, 52px
│  └───────────────────────┘  │
│                             │
│  By continuing you agree…   │
└─────────────────────────────┘
```

- **L:** button shows spinner, input disabled.
- After submit → **"Check your inbox"** screen: big mail glyph, the email shown, "Open mail app" button, "Resend" (60s cooldown), "Use a different email".
- Magic link opens app via deep link → `verify.tsx` exchanges token → routes to `(onboarding)/join` (first run) or `(app)` (returning).
- **R:** inline error under input ("That doesn't look like an email" / "Couldn't send — try again"). Never a blocking modal.

### 3.2 Join / Create Pool

**Purpose:** get into a pool in one step; the deep-link path auto-fills the code.
**Components (Join):** 6-char code input (segmented boxes, auto-advance, paste-aware), "Join pool" button, "or create a pool" link.
**Data:** `pools` lookup by `invite_code` → returns `meta` (name, sport, player count, pot) for a confirmation preview before committing.
**Primary action:** "Join pool" → preview sheet → "Confirm" inserts a `pool_members` row → lands on Standings.

```
 JOIN A POOL
 Enter the 6-character code
 ┌──┐┌──┐┌──┐┌──┐┌──┐┌──┐
 │ F││ A││ D││ 2││ 6││ X│      ← auto-advance, monospaced
 └──┘└──┘└──┘└──┘└──┘└──┘
 ┌───────────────────────┐
 │      Join pool        │
 └───────────────────────┘
        or create a pool →
```

- Deep link `pundit://join/FAD26X` (and `https://pundit.app/join/FAD26X`) pre-fills all six boxes and auto-validates.
- **Preview sheet on valid code:** "*Pundit World Cup 2026 pool* · 27 players · $3,900 pot · 72 games" + Confirm.
- **R:** invalid/expired code → boxes shake (haptic `notificationError`), "We couldn't find that pool."
- **Create flow** (commissioner): name → sport (preset list) → entry/pot (optional) → generates an invite code + share sheet. This is the future "commissioner mode" entry point; for v1 it can stub to "Coming soon" if pool creation isn't wired, but the route exists.

### 3.3 Standings (Home)

**Purpose:** the daily-return screen. Answer "where am I / who's winning / what changed."
**Components:** your-rank **hero card**, podium row (top 3), full standings `FlatList`, scoring-legend footer, pull-to-refresh.
**Data:** `buildStandings(comp, results)` → `[{ rank, name, pts, byTier.exact, byTier.result, played, delta }]`. `delta` (rank movement since last result) is new mobile metadata — compute from previous standings snapshot.
**Primary actions:** tap any row → Player Card; tap header title → pool switcher; pull down → refresh.

```
┌─────────────────────────────────────┐
│  21 of 72 scored · 27 players       │
│ ┌─────────────────────────────────┐ │
│ │  YOU                       ▲ 2  │ │  ← hero: your rank movement
│ │  #6 · 58 pts                    │ │
│ │  9 exact · 7 results            │ │
│ │  4 pts behind 5th  ·  see card →│ │
│ └─────────────────────────────────┘ │
│                                     │
│  🥇 Maria   🥈 Patrick  🥉 KC       │  ← podium chips
│   64        61          60          │
│                                     │
│  #  Player            Pts  Ex  ▲▼   │
│  1  Maria             64   12  —    │
│  2  Patrick           61   10  ▲1   │
│  …                                  │
│  6  You  ◄            58    9  ▲2   │  ← highlighted row
│  …                                  │
│  Scoring: 5 exact · 3 result        │
└─────────────────────────────────────┘
```

- **Hero card** replaces the web header chip — it is the single most important pixel block in the app. Shows rank, points, exact/result counts, gap to the rank above, and movement arrow.
- Row is a `Pressable`; long-press → quick peek of that player's last 3 results (context menu / preview).
- **Realtime:** subscribed to `results` changes for this pool. On insert/update, recompute standings, animate row reorder (`LayoutAnimation` / Reanimated), flash the changed rows, fire a light haptic if *your* rank moved.
- **L:** skeleton hero + 8 shimmer rows.
- **E:** (no results yet) hero shows "— · 0 pts", board lists everyone tied at 0 with copy "No games scored yet. Predictions locked, may the best pundit win."
- **R:** stale banner "Couldn't refresh — showing last synced standings" with retry; keep showing cached data.

### 3.4 Games / Fixtures

**Purpose:** browse all fixtures, see which are scored, jump to a game.
**Components:** sticky filter bar (All / Scored / Upcoming · group chips A–L), section list grouped by date or group, each row = group badge + teams + (your pick) + (result or "—") + your points pill.
**Data:** `games[]` + `results{}`; per row `scoreOne(game.p[myIndex], results[n], tiers)` for your points pill.
**Primary action:** tap a row → Game detail.

```
┌─────────────────────────────────────┐
│ [All] Scored Upcoming  A B C D … L  │  ← filter chips, horizontal scroll
├─────────────────────────────────────┤
│ ─ Thu Jun 11 ─────────────────────  │
│ [A] Mexico  v  South Africa         │
│      your pick 3–0   result 2–0  +3 │  ← green pill
│ [A] S.Korea v  Czechia              │
│      your pick 1–1   result 2–1  +0 │
│ ─ Fri Jun 12 ─────────────────────  │
│ [B] Canada  v  Bosnia    · upcoming │  ← no result yet
│      your pick 2–1        tap →      │
└─────────────────────────────────────┘
```

- Group badge keeps the existing A–L color coding (move `GROUP_COLORS` from App.jsx into the theme).
- Points pill colors map to tier (exact / result / miss) — same semantics as today, now a reusable `<PointsPill tier pts />`.
- **L:** shimmer rows. **E:** "No fixtures yet." **R:** retry banner.

### 3.5 Game Detail + Score Entry (commissioner)

**Purpose:** see every player's prediction for one fixture; let the commissioner enter/edit the official result.
**Components:** match header (teams, date, group), **result block** (read-only for members; editable stepper for commissioner), full prediction list (all players' picks + their points once scored), "who nailed it" highlight.
**Data:** `game`, `results[n]`, all `game.p[]`; `scoreOne` per player.
**Primary action (commissioner):** edit result via stepper → optimistic save to Supabase → realtime fans out.

```
┌─────────────────────────────────────┐
│ [A] Group A · Thu Jun 11            │
│        Mexico   2  –  0   S.Africa  │  ← result block
│        ┌───┐ ┌───┐   (commissioner) │
│        │ ▲ │ │ ▲ │                  │  ← steppers, big targets
│        │ 2 │ │ 0 │                  │
│        │ ▼ │ │ ▼ │                  │
│        └───┘ └───┘                  │
│        [ Save result ]              │
├─────────────────────────────────────┤
│  Predictions (27)                   │
│  Maria      2–0   ● exact      +5   │
│  You        3–0   ● result     +3   │
│  Patrick    1–0   ● result     +3   │
│  …          0–0   ○ miss       +0   │
└─────────────────────────────────────┘
```

- **Member view:** result block is read-only; no steppers. Predictions list still shows everyone (the social payoff — "who called it").
- **Commissioner view:** steppers (replace the web's two 34px text inputs). Each ▲/▼ tap = `selectionAsync` haptic. "Save" → optimistic update (UI updates instantly, row pills recompute locally), then Supabase write; on failure, roll back + toast "Couldn't save — tap to retry."
- "Clear result" lives in an overflow (•••) to avoid accidental wipes; confirm via action sheet.
- **States:** unscored game → result block shows "— –" placeholder; predictions list shows picks with no pills yet.

### 3.6 My Picks (Player view, self)

**Purpose:** the player's personal scorecard — your picks, how each scored, your totals.
**Components:** four stat tiles (Points / Rank / Exact / Results), list of your scored games with pick vs actual + pill, optional "best call / worst miss" callouts.
**Data:** `board.find(me)` for tiles; your `game.p[myIndex]` vs `results[n]` per row.
**Primary action:** tap a row → that Game detail.

```
┌─────────────────────────────────────┐
│  My Picks                           │
│ ┌──────┬──────┬──────┬──────┐       │
│ │ 58   │ #6   │ 9    │ 7    │       │
│ │ Pts  │ Rank │Exact │ Res  │       │
│ └──────┴──────┴──────┴──────┘       │
│  Best call: Germany 7–1  +5         │
│                                     │
│  [A] Mexico v S.Africa              │
│       pick 3–0 · actual 2–0    +3   │
│  [A] Germany v Curaçao              │
│       pick 4–0 · actual 7–1    +0   │
│  …                                  │
└─────────────────────────────────────┘
```

- This is the existing "Player View," minus the player `<select>` dropdown — on mobile it defaults to *you*. Viewing *other* players happens via the Player Card route (3.7), reached by tapping names on the board. (Same component, different `playerId` param.)
- **E:** "No games scored yet — your picks are locked in." **L:** skeleton tiles + rows.

### 3.7 Player Card (other players)

**Purpose:** scout a rival — their rank, totals, and pick history.
**Components:** identical to My Picks but for `player/[id]`, plus a "vs you" toggle that overlays your pick alongside theirs per game (the social diff).
**Data:** same engine, `playerId` index.
**Primary action:** "vs you" toggle; tap a game → Game detail.

```
 KC · #3 · 60 pts
 [ overall ] [ vs you ]
 [C] Brazil v Morocco
   KC 2–0   you 2–1   actual 1–1
   KC +0    you +3
```

### 3.8 Pool Info / Rules (sheet)

**Purpose:** reference — the human-readable rule book, prizes, members, invite.
**Components:** scrollable sections from `rules.sections` (icon + title + blurb + rows), prize table, members list (avatars), **"Invite friends"** button (share sheet), invite code with copy.
**Data:** `rules`, `meta`, `players`, pool `invite_code`.
**Primary action:** "Invite friends" → native `Share` with the deep link + code.

```
 ⚽ Match Scoring
   5  Exact score   — nailed the scoreline
   3  Correct result — right winner, wrong score
 ✨ Bonus Points …
 🏆 Final 4 — Champion Picks …
 💰 Entry & Prizes  $3,900 pot …
 ──────────────────────────────
 👥 27 members
 🔗 Invite code  FAD26X     [Copy]
 [ Invite friends ]
```

- Presented as a native bottom sheet / modal from the header, not a tab. Keeps the existing `rules` data shape verbatim, so no engine change.
- Replace the personal-name credit line in current `rules.credit` with a neutral "Pundit · house rules set by the commissioner."

### 3.9 Profile / Settings

**Purpose:** identity + app/account controls + pool management.
**Components:** avatar + display name (editable), "My pools" list with switcher, notification toggles, theme (dark default, system option), sign out, commissioner badge if applicable.
**Data:** Supabase `auth.user`, `profiles`, `pool_members`.
**Primary actions:** switch pool, edit profile, manage notifications, sign out.

```
 👤  [avatar]  Your name        ✎
 ─ My pools ─────────────────────
 ● WC 2026 pool      #6 · 58 pts
 + Join or create a pool
 ─ Notifications ────────────────
 [x] New result scored
 [x] My rank changed
 [ ] Daily summary
 ─ Appearance ───────────────────
 Theme  [ Dark ▾ ]
 ─────────────────────────────────
 Sign out
```

---

## 4. Component Inventory — App.jsx → React Native

| Current `App.jsx` block (inline styles) | RN replacement | Notes |
|---|---|---|
| Root `<div>` page wrapper | `SafeAreaView` + `View` | dark bg from theme token, respect notch/home indicator |
| Tab `<button>` row (`leaderboard/games/player/rules`) | Expo Router `<Tabs>` (bottom) | tabs change from 4-segmented to native bottom bar; Player + Rules leave the bar |
| Header "you" chip | `<RankHero />` card | promoted to its own hero block on Standings |
| Podium top-3 `<div>`s | `<Podium />` (3 × `<PodiumChip />`) | flex row of pressables |
| Leaderboard **`<table>`** | **`FlatList`** of `<StandingRow />` | **web-only `<table>` must go** — RN has no table; use FlatList for virtualization across 27+ rows |
| `<tr>` row | `<StandingRow />` (`Pressable` + `View`/`Text`) | highlight = themed bg; movement arrow added |
| Games list `<div>` column | `<SectionList>` of `<GameRow />` | grouped by date/group |
| Group color square | `<GroupBadge group />` | `GROUP_COLORS` → theme map |
| Result tier badge `+pts` | `<PointsPill tier pts />` | shared by Games, Game detail, Player Card |
| **Score `<input>` (34px text)** | **`<ScoreStepper />`** | **web-only tiny inputs must go** — replace with stepper (▲/▼ + numeric); thumb-sized, haptic |
| ✓ / ✕ edit buttons | sheet "Save" / overflow "Clear" | move destructive clear behind confirm |
| Player `<select>` dropdown | route param `player/[id]` (+ optional `ActionSheet`) | no native long `<select>`; pick via tapping board names |
| Stat tiles (Player View) | `<StatTile />` × grid | reuse on My Picks + Player Card |
| Rules `sec.rows` map | `<RuleRow />` inside sheet `ScrollView` | data shape unchanged |
| **All `style={{…}}` inline objects** | **`StyleSheet.create` + theme tokens** | **the entire inline-style approach is replaced**; ~every block in App.jsx currently inlines styles. Centralize into `theme.ts` + per-component `StyleSheet` |
| `useState` results (local, non-persistent) | Supabase query + realtime + optimistic cache | `results` becomes the one mutable DB table (per CLAUDE.md roadmap) |

**Engine stays untouched.** `scoring.js` (`scoreOne`, `buildStandings`, `gamesPlayed`, `sign`) is pure and platform-agnostic — it ships to RN as-is. The competition config shape (`meta/players/games/results/scoring/rules`) is preserved; only its *source* changes from a static file to Supabase rows.

---

## 5. Design Tokens

Color **roles** only — **Branding team owns final hex.** The current app's dark palette (`#0a0e1a` bg, `#8b5cf6` violet accent, tier greens/reds) is the *reference*, not the contract.

### Color slots (semantic roles)

| Token | Role | Current reference (Branding may change) |
|---|---|---|
| `bg` | app background | very dark navy |
| `surface` | cards, rows, sheets | dark slate |
| `surfaceAlt` | table header / pressed | slightly lighter slate |
| `border` | hairlines | low-contrast slate |
| `text` | primary text | near-white |
| `textMuted` | secondary/labels | grey-blue |
| `textFaint` | tertiary/meta | dim slate |
| `accent` | brand / active tab / your-row | violet |
| `accentSoft` | tinted backgrounds for accent | violet @ low alpha |
| `positive` | exact score / gains | green |
| `info` | correct result tier | blue/violet |
| `negative` | miss / errors / drops | red |
| `warning` | stale/offline banners | amber |
| `gold/silver/bronze` | podium 1/2/3 | amber / grey / brown |
| `group.A … group.L` | group badges | existing 12-hue ramp |

### Spacing scale (4-pt base)
`xs 4 · sm 8 · md 12 · lg 16 · xl 24 · 2xl 32`

### Type scale
| Token | Size / weight | Use |
|---|---|---|
| `display` | 28 / 800 | rank hero number |
| `title` | 22 / 800 | screen titles |
| `heading` | 16 / 800 | section headings |
| `body` | 15 / 600 | rows, picks |
| `label` | 13 / 600 | secondary |
| `caption` | 11–12 / 600, +letterspacing, uppercase | meta, tile labels |

### Radii
`sm 8 · md 11 · lg 14 · pill 999`  (matches the 8–14px radii already used across cards/rows; pills for points/badges).

### Elevation
Flat, border-led (the current design uses 1px borders, not shadows). Tokens: `e0` none · `e1` subtle border · `e2` sheet/modal (border + faint shadow on iOS, elevation 4 on Android). Keep shadows minimal — dark-mode-first design reads better with borders than drop shadows.

---

## 6. Key Flows

### Flow A — First run → join pool → make/see predictions
1. Open app → **Welcome** → enter email → "Continue with email."
2. Magic-link email → tap link → deep-link `verify` → token exchange.
3. First run → **Profile setup** (display name + avatar).
4. → **Join** screen (or arrived via invite deep link with code pre-filled).
5. Enter/confirm 6-char code → **preview sheet** ("WC 2026 pool · 27 players · $3,900") → Confirm → `pool_members` insert.
6. Land on **Standings** — hero shows "— · 0 pts" until games score.
7. Tap **Games** → see all 72 fixtures with your locked-in predictions and "upcoming" states.
8. Tap **My Picks** → personal scorecard (empty until results arrive).
   *Predictions for the demo pool are pre-seeded from config; live prediction-*entry* (before kickoff) is a v2 screen reusing the `<ScoreStepper />` — same component as score entry, written to `predictions` instead of `results`.*

### Flow B — Commissioner enters a result → everyone's board updates live
1. Commissioner opens **Games** → taps a fixture → **Game detail**.
2. Result block shows steppers (commissioner only). Sets Mexico **2** – **0** (each tap = haptic).
3. Taps **Save result** → **optimistic update**: local UI recomputes instantly (`scoreOne` per player, pills + standings update on-device) → Supabase `results` upsert in background.
4. Supabase **realtime** broadcasts the `results` change to every connected member.
5. On each member's device: `buildStandings` recomputes, **Standings** rows **reorder with animation**, changed rows flash, and if a member's *own* rank moved they feel a light haptic + see the hero's ▲/▼ update.
6. If the commissioner's write fails: optimistic state **rolls back**, toast "Couldn't save — tap to retry." Members never saw the bad state (write-then-broadcast).

---

## 7. Mobile-Specific Concerns

- **Gestures:** swipe-back on every pushed screen (Player Card, Game detail) via native stack. Long-press a board row → context-menu peek of recent form. Horizontal swipe on filter chips (Games). No custom gestures that fight platform conventions (principle 5).
- **Pull-to-refresh:** Standings, Games, My Picks each use `RefreshControl` to force a Supabase re-sync. Tinted to `accent`. (iOS resistance-based pull, per 2026 patterns.)
- **Haptics (`expo-haptics`):** `selectionAsync` on each score stepper tick and tab change; `notificationSuccess` on result saved; `notificationError` on bad invite code / failed save; light impact when *your* rank changes live. Haptics communicate state your eyes confirm a beat later — used as a design medium, not decoration.
- **Safe areas:** `SafeAreaView` + `useSafeAreaInsets`; header respects status bar/notch, bottom tab respects home indicator, sheets respect bottom inset.
- **Dark-mode-first:** the app is dark by default (matches current design). Provide a light variant via theme tokens, but ship dark as the primary; "system" is an option in Profile, not the forced default.
- **Accessibility:** every `Pressable` gets `accessibilityRole` + `accessibilityLabel` (e.g. board row → "Rank 6, You, 58 points, up 2"). Tier pills must not rely on color alone — include the glyph (●/○) and "+N" text (already in the sketches) so colorblind users get the signal. Min 44×44pt tap targets (the 34px web inputs fail this — another reason steppers replace them). Respect Dynamic Type / font scaling; test the standings row at large text sizes. Honor `prefers-reduced-motion` → disable row-reorder animation, keep the flash.
- **Offline / optimistic UI:** results writes are optimistic with rollback (Flow B). Reads are cache-first: last-synced standings render immediately on launch, then realtime/refresh reconciles. A subtle `warning`-toned banner signals "offline — showing last synced" rather than blocking. Queue a failed commissioner write for retry rather than discarding it.

---

## Appendix — Engine/Data contracts this spec relies on (unchanged)

- `buildStandings(comp, results)` → ranked rows with `pts`, `byTier.exact`, `byTier.result`, `played`, `rank`. Mobile adds a derived `delta` (rank movement) computed client-side from the prior snapshot.
- `scoreOne(pred, actual, tiers)` → `{ pts, tier }`; drives every `<PointsPill>`.
- Config shape `{ meta, players, games, results, scoring, rules }` preserved; `results` migrates to a Supabase table (the only mutable one), everything else seeds from config/DB.
- `scoring.adjustments` / `tiebreakSeed` remain engine-internal — surfaced to UI only through standings output and the Rules sheet; no mobile screen edits them in v1 (commissioner-mode territory).
