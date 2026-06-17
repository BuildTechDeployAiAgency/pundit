// Registry of all competitions Pundit knows about.
// Add a new sport/league by importing its config file and listing it here.
// (Later: this becomes a DB query keyed by user + competition.)

import wc2026Fadi from "./competitions/wc2026-fadi.js";

export const competitions = {
  [wc2026Fadi.meta.id]: wc2026Fadi,
};

export const competitionList = Object.values(competitions);

// The competition shown on load. Swap freely, or make it user-selectable.
export const defaultCompetitionId = wc2026Fadi.meta.id;

export function getCompetition(id = defaultCompetitionId) {
  return competitions[id] || wc2026Fadi;
}
