// ============================================================
// Template registry. A template is a starter `config` factory for a
// kind of competition; the create-pool flow clones one to seed a new
// tenant. Adding a sport = adding a file here, not touching the engine.
// (Later: World Cup is the base; league season / bracket / survivor follow.)
// ============================================================

import type { Template } from '../../lib/types';
import worldCup from './world-cup';

export const templates: Record<string, Template> = {
  [worldCup.id]: worldCup,
};

export const templateList: Template[] = Object.values(templates);

export const defaultTemplateId = worldCup.id;

export function getTemplate(id: string = defaultTemplateId): Template | undefined {
  return templates[id];
}
