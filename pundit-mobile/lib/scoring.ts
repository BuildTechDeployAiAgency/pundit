// ============================================================
// Pundit scoring engine — sport- and competition-agnostic.
// Ported verbatim from the web app (pundit/src/lib/scoring.js), typed.
// No house rule is hard-coded here; everything comes from the config.
// ============================================================

import type { Competition, Score, StandingRow, Tier } from './types';

export function sign(h: number, a: number): -1 | 0 | 1 {
  return h === a ? 0 : h > a ? 1 : -1;
}

const BUILTIN_TESTS: Record<string, (p: Score, a: Score) => boolean> = {
  exact: (p, a) => p[0] === a[0] && p[1] === a[1],
  result: (p, a) => sign(p[0], p[1]) === sign(a[0], a[1]),
};

/**
 * Score a single prediction against a result using the competition's tiers.
 * Tiers are evaluated in order; the FIRST match wins (order highest-value first).
 */
export function scoreOne(
  pred: Score,
  actual: Score,
  tiers: Tier[]
): { pts: number; tier: string } {
  for (const tier of tiers) {
    const test = typeof tier.test === 'function' ? tier.test : BUILTIN_TESTS[tier.id];
    if (test && test(pred, actual)) return { pts: tier.pts, tier: tier.id };
  }
  return { pts: 0, tier: 'miss' };
}

/**
 * Build the full standings.
 * @param comp     competition config (players, games, scoring)
 * @param results  { [gameNumber]: [homeGoals, awayGoals] } — may be a hypothetical
 *                 overlay for what-if/simulation (the engine is pure either way).
 */
export function buildStandings(
  comp: Competition,
  results: Record<number, Score>
): StandingRow[] {
  const { players, games, scoring } = comp;
  const tiers = scoring.tiers;
  const adjust = scoring.adjustments || {};
  const seed = scoring.tiebreakSeed || players;
  const seedIdx = (name: string) => {
    const i = seed.indexOf(name);
    return i === -1 ? 9999 : i;
  };

  const rows: StandingRow[] = players.map((name, i) => ({
    name,
    i,
    rank: 0,
    pts: adjust[name] || 0,
    bonus: adjust[name] || 0,
    played: 0,
    byTier: {},
  }));

  for (const g of games) {
    const res = results[g.n];
    if (!res) continue;
    players.forEach((_, i) => {
      const s = scoreOne(g.p[i], res, tiers);
      rows[i].pts += s.pts;
      rows[i].played += 1;
      rows[i].byTier[s.tier] = (rows[i].byTier[s.tier] || 0) + 1;
    });
  }

  rows.sort(
    (x, y) =>
      y.pts - x.pts ||
      (y.byTier.exact || 0) - (x.byTier.exact || 0) ||
      seedIdx(x.name) - seedIdx(y.name)
  );
  rows.forEach((r, idx) => (r.rank = idx + 1));
  return rows;
}

/** Count of games that have a result entered. */
export function gamesPlayed(results: Record<number, Score> | null | undefined): number {
  return Object.keys(results || {}).length;
}
