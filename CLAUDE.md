# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

Pundit runs sports prediction pools under a league's own house rules. The core bet: **a pool is data, not code** — scoring tiers, bonuses, prize pots, and the roster all live in one config object per competition. The scoring engine and UI stay generic; adding a pool means adding a file, not editing the engine.

Current state: single in-memory React/Vite SPA, no backend, no auth. One real competition shipped — *Fadi's World Cup Pool 2026* (27 players, 72 group games, $3,900 pot).

## Layout gotcha

The runnable app is in **`pundit/`**, not the repo root. `package.json`, `node_modules`, and all `src/` live there. Run every npm command from `pundit/`.

The repo root also holds `scoring.js` and `wc2026-fadi.js` — these are **byte-identical duplicates** of `pundit/src/lib/scoring.js` and `pundit/src/data/competitions/wc2026-fadi.js`, left over from scaffolding. They are not imported by anything. The source of truth is the copies under `pundit/src/`. Don't edit the root duplicates expecting the app to change.

## Commands

```bash
cd pundit
npm install
npm run dev       # http://localhost:5173
npm run build     # production build → pundit/dist/
npm run preview   # serve the built dist/
```

No test runner, linter, or formatter is configured yet.

## Architecture

Three layers, deliberately decoupled — keep them that way:

1. **Engine** — `pundit/src/lib/scoring.js`. Pure functions, zero house rules baked in. `scoreOne(pred, actual, tiers)` walks tiers top-down and returns the **first** match (so order tiers highest-value first). `buildStandings(comp, results)` produces the ranked board. Two built-in tier tests referenced by string id: `exact`, `result`. A tier can instead supply its own `test(pred, actual) => boolean`.

2. **Data** — `pundit/src/data/`. `index.js` is the competition registry (`competitions` map + `defaultCompetitionId` + `getCompetition(id)`). Each pool is one file under `competitions/`. A competition exports `{ meta, players, games, results, scoring, rules }`:
   - `players` — roster array; **its order is the index basis for everything**. `games[].p[i]` is `players[i]`'s prediction `[home, away]`.
   - `games[].p` — every player's prediction, parallel to `players`.
   - `results` — `{ [gameNumber]: [home, away] }`, the only mutable table (this is what becomes a DB row later).
   - `scoring` — `{ tiers, adjustments?, tiebreakSeed? }`.
   - `rules` — human-readable rule book; drives the Rules tab UI directly.

3. **UI** — `pundit/src/App.jsx`. One component, four tabs (Leaderboard / All Games / Player View / Rules), all driven off `getCompetition()`. Results edits are local `useState`; nothing persists across reload.

### Adding a competition

Copy `competitions/wc2026-fadi.js`, rewrite the six exports, register it in `data/index.js`. Do not touch the engine or App.jsx.

### Why some scoring lives in `adjustments`

`scoring.tiers` only encodes rules the prediction-vs-result data can actually compute (`exact`, `result`). House rules that need state the data doesn't carry — the "correct outcome after ET/pens" knockout point, the "90:00-exact then conceded in stoppage time" consolation point, contrarian bonuses, Final-4 champion picks — are reconciled by hand into `scoring.adjustments` (`{ playerName: points }`) against the official master sheet. When a live fixtures feed exposes 90-minute states, those move out of `adjustments` into real tiers/logic. Treat `adjustments` as a temporary bridge, not the design.

### Standings tiebreak

`buildStandings` sorts by: total points → most `exact` hits → `tiebreakSeed` order (falls back to `players` order if no seed). The seed encodes the master sheet's official ordering.

## Roadmap (from README, in order)

1. Persistence — move `players/games/results` to Supabase or SQLite; `results` is the only mutable table.
2. Auth + multi-tenant — sign in, create/join pools by invite code.
3. Fixtures feed — auto-import schedules + live results per sport.
4. Commissioner mode — UI to define tiers/bonuses/prizes (the config object becomes a form).
5. Notifications & sharing.
