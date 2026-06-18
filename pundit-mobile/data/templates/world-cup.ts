// ============================================================
// Template: "World Cup style". The reusable starter config for a
// knockout-tournament prediction pool — scoring tiers, the rule book,
// and the fixture schedule, MINUS any tenant's roster/predictions.
//
// A commissioner clones this + names it to spin up a new tenant pool.
// First template in the registry; more sports follow as files.
// ============================================================

import type { Fixture, Template } from '../../lib/types';
import wc2026 from '../competitions/wc2026';

// Fixture schedule = the games stripped of predictions (schedule is template
// data, shared by every World Cup pool; predictions are tenant data).
const fixtures: Fixture[] = wc2026.games.map(({ p, ...fixture }) => fixture);

const worldCupTemplate: Template = {
  id: 'world-cup',
  label: 'World Cup style',
  sport: 'football',
  description:
    'Group stage + knockout score-prediction pool. Exact-score and correct-result tiers, contrarian + total-goals bonuses, and Final-4 champion picks. The format the reference Pundit pool runs.',
  scoring: wc2026.scoring,
  rules: {
    tagline: wc2026.rules.tagline,
    sections: wc2026.rules.sections,
    credit: wc2026.rules.credit,
  },
  fixtures,
};

export default worldCupTemplate;
