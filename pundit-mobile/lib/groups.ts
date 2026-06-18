// ============================================================
// Group-stage table builder. Pure: derives each group's standings
// (P/W/D/L/GF/GA/GD/Pts) from the games + entered results. No house
// rules — standard 3-1-0 football points. Used by the Groups screen.
// ============================================================

import type { Competition, Score } from './types';

export interface TeamRow {
  team: string;
  p: number; w: number; d: number; l: number;
  gf: number; ga: number; gd: number; pts: number;
}

export interface GroupTable {
  group: string;
  rows: TeamRow[];
}

export function buildGroupTables(
  comp: Competition,
  results: Record<number, Score>
): GroupTable[] {
  const groups = new Map<string, Map<string, TeamRow>>();

  const ensure = (grp: string, team: string) => {
    if (!groups.has(grp)) groups.set(grp, new Map());
    const g = groups.get(grp)!;
    if (!g.has(team)) g.set(team, { team, p: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, gd: 0, pts: 0 });
    return g.get(team)!;
  };

  for (const game of comp.games) {
    if (!game.grp) continue;
    // Register both teams so unplayed groups still show their four sides.
    const home = ensure(game.grp, game.h);
    const away = ensure(game.grp, game.a);
    const res = results[game.n];
    if (!res) continue;
    const [hg, ag] = res;
    home.p++; away.p++;
    home.gf += hg; home.ga += ag;
    away.gf += ag; away.ga += hg;
    if (hg > ag) { home.w++; home.pts += 3; away.l++; }
    else if (hg < ag) { away.w++; away.pts += 3; home.l++; }
    else { home.d++; away.d++; home.pts++; away.pts++; }
  }

  return [...groups.entries()]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([group, teams]) => {
      const rows = [...teams.values()];
      rows.forEach((r) => (r.gd = r.gf - r.ga));
      rows.sort((x, y) => y.pts - x.pts || y.gd - x.gd || y.gf - x.gf || x.team.localeCompare(y.team));
      return { group, rows };
    });
}
