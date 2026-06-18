// ============================================================
// Competition registry. Each pool is one Competition config.
// MVP: a static map seeded from files. Multi-tenant target: this
// becomes a Supabase query keyed by pool_id — `results` is the only
// mutable table; everything else is the tenant's `pools.config`.
// ============================================================

import type { Competition } from '../lib/types';
import wc2026 from './competitions/wc2026';

export const competitions: Record<string, Competition> = {
  [wc2026.meta.id]: wc2026,
};

export const competitionList: Competition[] = Object.values(competitions);

export const defaultCompetitionId = wc2026.meta.id;

export function getCompetition(id: string = defaultCompetitionId): Competition {
  return competitions[id] || wc2026;
}

export { templates, templateList, getTemplate } from './templates';
