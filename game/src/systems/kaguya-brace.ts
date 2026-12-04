import type { MapId } from '../data/characters';
import { KAGUYA_SPUR } from '../data/clan-techniques';
import { JUTSUS } from '../data/jutsus';
import { KAGUYA_BRACE, KAGUYA_PARTS } from '../data/kaguya-brace';
import { addLog, type Campaign } from '../state/campaign';
import { geninStage } from './genin';
import { hospital } from './hospital';
import { WOODS_COMPRESS, woodsPatrolClosed } from './konoha-forest';
import { advanceLocalMission, canAdvanceLocalMission, localMissionState } from './local-missions';
import { practice } from './progression';
import { woodsSearch } from './woods-search';

export const KAGUYA_BRACE_COST = { hp: JUTSUS[KAGUYA_SPUR].healthCost ?? 0, stamina: JUTSUS[KAGUYA_SPUR].staminaCost };
export const KAGUYA_BRACE_REWARD = { xp: 70, ryo: 55 };
const PARTS_KEY = 'kaguya-maca-ferramentas';
const RESULT_KEY = 'kaguya-maca-metodo';

export const KAGUYA_RESCUE = {
  key: 'missao-kaguya-maca-da-ronda',
  title: 'A maca da ronda',
  offerMap: 'hospital',
  steps: [
    { id: 'reparo', label: 'Examine o suporte da maca perto da ponte sul da Floresta de Konoha.', map: 'bosque' },
    { id: 'relato', label: 'Leve a maca dobrada e o relato a Kaede no Hospital.', map: 'hospital' },
  ],
  eligible: (c: Campaign) => c.era === 'classico' && c.profile.clan === 'Kaguya'
    && geninStage(c) === 'concluida' && Object.hasOwn(c.jutsus, KAGUYA_SPUR),
  suspended: (c: Campaign) => woodsPatrolClosed(c) || woodsSearch(c) === 'escolta',
  reward: { ryo: KAGUYA_BRACE_REWARD.ryo, items: { [WOODS_COMPRESS.id]: 1 } },
} as const;

export function kaguyaRescueStage(c: Campaign) {
  if (KAGUYA_RESCUE.eligible(c)) return localMissionState(c, KAGUYA_RESCUE);
}

export function offerKaguyaRescue(c: Campaign) {
  return hospital(c).state === 'aberto' && canAdvanceLocalMission(c, KAGUYA_RESCUE, undefined);
}

export function startKaguyaRescue(c: Campaign) {
  return offerKaguyaRescue(c) && advanceLocalMission(c, KAGUYA_RESCUE, undefined);
}

function near(c: Campaign, { x, y, r }: { x: number; y: number; r: number }) {
  return Math.hypot(c.x - x, c.y - y) < r;
}

export function kaguyaPartsPlan(c: Campaign) { return c.flags[PARTS_KEY] === true; }

export function kaguyaPartsMissing(c: Campaign) {
  return KAGUYA_PARTS.filter(part => c.flags[part.id] !== true);
}

export function kaguyaRescueSpots(c: Campaign, map: MapId) {
  if (map !== 'bosque' || kaguyaRescueStage(c) !== 'reparo' || KAGUYA_RESCUE.suspended(c)) return [];
  return [KAGUYA_BRACE, ...(kaguyaPartsPlan(c) ? kaguyaPartsMissing(c) : [])];
}

export function planKaguyaParts(c: Campaign) {
  if (kaguyaPartsPlan(c) || !near(c, KAGUYA_BRACE) || !canAdvanceLocalMission(c, KAGUYA_RESCUE, 'reparo')) return false;
  c.flags[PARTS_KEY] = true;
  return true;
}

export function collectKaguyaPart(c: Campaign, id: string) {
  const part = kaguyaPartsMissing(c).find(candidate => candidate.id === id);
  if (!part || !kaguyaPartsPlan(c) || !near(c, part) || !canAdvanceLocalMission(c, KAGUYA_RESCUE, 'reparo')) return false;
  c.flags[id] = true;
  return true;
}

export function canUseKaguyaSpur(c: Campaign) {
  return c.hp > KAGUYA_BRACE_COST.hp && c.stamina >= KAGUYA_BRACE_COST.stamina;
}

export function releaseKaguyaStretcher(c: Campaign, method: 'espora' | 'ferramentas') {
  if (!near(c, KAGUYA_BRACE)) return false;
  const spur = method === 'espora';
  const ready = spur ? canUseKaguyaSpur(c) : kaguyaPartsPlan(c) && !kaguyaPartsMissing(c).length;
  if (!ready || !advanceLocalMission(c, KAGUYA_RESCUE, 'reparo')) return false;
  if (spur) {
    c.hp -= KAGUYA_BRACE_COST.hp;
    c.stamina -= KAGUYA_BRACE_COST.stamina;
  }
  c.flags[RESULT_KEY] = method;
  addLog(c, 'Soltou a maca da ronda e dobrou o tecido para o transporte.');
  return true;
}

export function kaguyaRescueMethod(c: Campaign) {
  const method = c.flags[RESULT_KEY];
  return method === 'espora' || method === 'ferramentas' ? method : undefined;
}

export function finishKaguyaRescue(c: Campaign) {
  const method = kaguyaRescueMethod(c);
  if (!method || hospital(c).state !== 'aberto' || !advanceLocalMission(c, KAGUYA_RESCUE, 'relato')) return;
  c.xp += KAGUYA_BRACE_REWARD.xp;
  return { mastery: practice(c, KAGUYA_SPUR, method === 'espora' ? 14 : 8) };
}

export function kaguyaRescueLabel(c: Campaign) {
  const stage = kaguyaRescueStage(c);
  if (!stage) return;
  if (stage === 'concluida') return 'Concluída · Maca devolvida ao Hospital';
  if (KAGUYA_RESCUE.suspended(c)) return 'A busca espera a guarda liberar a floresta';
  if (stage === 'reparo' && kaguyaPartsPlan(c)) {
    const missing = kaguyaPartsMissing(c);
    return missing.length ? `Reúna as ferramentas de escora · ${KAGUYA_PARTS.length - missing.length}/${KAGUYA_PARTS.length}`
      : 'Volte à maca com a corda e a cunha';
  }
  return KAGUYA_RESCUE.steps.find(step => step.id === stage)?.label;
}
