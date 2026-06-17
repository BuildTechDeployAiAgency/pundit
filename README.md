# Pundit

**Run any sports prediction pool with your league's own house rules.**

Pundit turns the spreadsheet-and-group-chat ritual — everyone predicts scores, someone tallies points by hand, the leaderboard lives in a screenshot — into a clean, live app. Unlike most prediction games (which lock you into fixed scoring and "bragging rights only"), Pundit is built to faithfully reproduce a commissioner's *exact* rules, including the weird ones, and to track real prize pools.

This repo starts from one real competition: **Fadi's World Cup Pool 2026**, a 30-year tradition with 27 players, custom scoring (exact / result / outcome tiers, a 90:00 consolation point, a contrarian bonus), Final-4 champion picks, and a $3,900 prize pot.

## Why it's different

| Most apps | Pundit |
|---|---|
| Fixed scoring | House rules are data — any tier structure, bonuses, adjustments |
| Football-first | Sport-agnostic engine (football today, anything with a result next) |
| Bragging rights only | First-class support for entry fees & prize pools |
| One competition | Config-driven: a new pool is a new file (later: a new DB row) |

## Stack

- **React 18 + Vite** — fast dev, static build, deploys anywhere (Vercel/Netlify/Pages).
- No backend yet — all state is in-memory. Persistence + auth is the next milestone.

## Getting started

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build → dist/
```

## Project structure

```
src/
  main.jsx                       app entry
  App.jsx                        UI: Leaderboard / All Games / Player View / Rules
  lib/
    scoring.js                   sport-agnostic scoring engine (no house rules baked in)
  data/
    index.js                     competition registry + active selection
    competitions/
      wc2026-fadi.js             one competition: meta, players, games, results, scoring, rules
```

### The key idea: competitions are config

Everything specific to a pool lives in one file under `data/competitions/`. The
engine (`lib/scoring.js`) and the UI (`App.jsx`) are generic. To add a new pool
— a Champions League sweep, an NBA playoffs bracket, an office Premier League
game — copy `wc2026-fadi.js`, edit its fields, and register it in `data/index.js`.

A competition config exposes:

- `meta` — id, name, sport, players-count, which player is "you"
- `players` — roster (defines column order for predictions)
- `games` — fixtures, each with every player's prediction `p[i] = [home, away]`
- `results` — actual scores entered so far `{ gameNumber: [home, away] }`
- `scoring` — `tiers` (evaluated top-down, first match wins), optional `adjustments`, `tiebreakSeed`
- `rules` — the human-readable rule book shown in the Rules tab

### Scoring engine

`scoring.tiers` is an ordered list; the first tier whose test passes wins. Two
test ids are built in (`exact`, `result`); any tier can supply a custom
`test(pred, actual) => boolean`. Season-level corrections (e.g. a knockout
"correct outcome" point, or the 90:00 consolation rule that depends on
90-minute state the feed doesn't expose) are applied via `scoring.adjustments`
until a live data source can compute them automatically.

## Roadmap

1. **Persistence** — move `players / games / results` to a store (Supabase or
   SQLite); `results` becomes the only mutable table.
2. **Auth + multi-tenant** — users sign in, create/join pools by invite code,
   one account across many competitions.
3. **Fixtures feed** — auto-import schedules + live results per sport instead of
   manual entry.
4. **Commissioner mode** — UI to define scoring tiers, bonuses, and prizes
   without editing code (the config object becomes a form).
5. **Notifications & sharing** — matchday recaps and leaderboard cards for the
   group chat.

## Credits

Original competition, rules, and design: © Fadi S. Chammas, 1996–2026.
Pundit app scaffold built from a personal tracker for the 2026 pool.
