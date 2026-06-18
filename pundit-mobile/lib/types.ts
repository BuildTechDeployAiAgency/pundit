// ============================================================
// Pundit shared types. A "pool" is data, not code: one Competition
// object fully describes a tenant's pool; the engine + UI stay generic.
// ============================================================

export type Score = [number, number]; // [home, away]

export interface Tier {
  id: string; // "exact" | "result" | custom
  pts: number;
  /** Optional custom test; if absent, a built-in test keyed by `id` is used. */
  test?: (pred: Score, actual: Score) => boolean;
}

export interface Scoring {
  tiers: Tier[];
  /** Manual house-rule points reconciled by hand: { [playerName]: points }. */
  adjustments?: Record<string, number>;
  /** Official order for level-on-points ties; falls back to `players` order. */
  tiebreakSeed?: string[];
}

export interface Game {
  n: number;
  grp?: string;
  h: string; // home team
  a: string; // away team
  d?: string; // ISO date
  /** Every player's prediction, parallel to `players`. p[i] = players[i]'s pick. */
  p: Score[];
}

/** A fixture with no predictions yet — the template/scaffold form of a Game. */
export type Fixture = Omit<Game, 'p'>;

export interface RuleRow {
  pts: string;
  label: string;
  desc: string;
}
export interface RuleSection {
  id: string;
  title: string;
  icon: string;
  blurb: string;
  rows: RuleRow[];
}
export interface Rules {
  competition: string;
  tagline?: string;
  sections: RuleSection[];
  credit?: string;
}

export interface Meta {
  id: string;
  name: string;
  sport: string;
  tagline?: string;
  totalGames?: number;
  /** "you" — highlighted in the UI (set per-tenant from the signed-in member). */
  highlightPlayer?: string;
}

export interface Competition {
  meta: Meta;
  players: string[];
  games: Game[];
  results: Record<number, Score>;
  scoring: Scoring;
  rules: Rules;
}

/** Output row from buildStandings. */
export interface StandingRow {
  name: string;
  i: number;
  rank: number;
  pts: number;
  bonus: number;
  played: number;
  byTier: Record<string, number>;
}

/**
 * A template: the reusable starter `config` for a kind of competition,
 * minus tenant-specific roster/predictions/results. The create-pool flow
 * clones a template + names it to spin up a new tenant pool.
 */
export interface Template {
  id: string;
  label: string;
  sport: string;
  description: string;
  scoring: Scoring;
  rules: Omit<Rules, 'competition'>;
  /** Optional pre-loaded fixture schedule (e.g. the WC bracket). */
  fixtures?: Fixture[];
}
