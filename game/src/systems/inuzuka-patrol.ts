import type { MapId } from '../data/characters';
import { INUZUKA_DASH } from '../data/clan-techniques';
import { INUZUKA_TRAILS, type InuzukaTrail } from '../data/inuzuka-patrol';
import { addLog, type Campaign } from '../state/campaign';
import { inuzukaCompanion, practiceWithCompanion } from './clan-training';
import { geninStage } from './genin';
import { woodsPatrolClosed } from './konoha-forest';
import { advanceLocalMission, canAdvanceLocalMission, localMissionState } from './local-missions';
import { practice } from './progression';
import { bond } from './relations';
import { woodsSearch } from './woods-search';

export const INUZUKA_RECOVERY_COST = 4;
export const INUZUKA_PATROL_REWARD = { xp: 65, ryo: 50 };
const REPORT_KEY = 'inuzuka-bolsa-relato';
const ROUTE_KEY = 'inuzuka-bolsa-margem';

export const INUZUKA_PATROL = {
  key: 'missao-inuzuka-rastro-de-canfora',
  title: 'Rastro de cânfora',
  offerMap: 'campo',
  steps: [
    { id: 'faro', label: 'Investigue os dois rastros na Floresta de Konoha e compare os sinais da chuva.', map: 'bosque' },
    { id: 'relato', label: 'Conte a Kiba o que aconteceu com a bolsa. Ele fica no Campo de Treino à tarde.', map: 'campo' },
  ],
  eligible: (c: Campaign) => c.era === 'classico' && geninStage(c) === 'concluida' && !!inuzukaCompanion(c),
  suspended: (c: Campaign) => woodsPatrolClosed(c) || woodsSearch(c) === 'escolta',
  reward: { ryo: INUZUKA_PATROL_REWARD.ryo, items: {} },
} as const;

export function inuzukaPatrolStage(c: Campaign) {
  return INUZUKA_PATROL.eligible(c) ? localMissionState(c, INUZUKA_PATROL) : undefined;
}

export function offerInuzukaPatrol(c: Campaign) {
  return c.period === 1 && canAdvanceLocalMission(c, INUZUKA_PATROL, undefined);
}

export function startInuzukaPatrol(c: Campaign) {
  return offerInuzukaPatrol(c) && advanceLocalMission(c, INUZUKA_PATROL, undefined);
}

export function inuzukaPatrolCompanion(c: Campaign) {
  if (c.map !== 'bosque') return;
  const stage = inuzukaPatrolStage(c);
  if ((stage === 'faro' || stage === 'relato') && !INUZUKA_PATROL.suspended(c)) return inuzukaCompanion(c);
}

export function inuzukaScentIsFresh(c: Campaign, trail: InuzukaTrail) {
  return trail.id === (c.seed % 2 === 0 ? 'norte' : 'sul');
}

export function inuzukaPatrolScentNotes(c: Campaign) {
  return INUZUKA_TRAILS.filter(trail => c.flags[trail.scent.id] === true);
}

export function inuzukaPatrolSpots(c: Campaign, map: MapId) {
  if (map !== 'bosque' || inuzukaPatrolStage(c) !== 'faro' || INUZUKA_PATROL.suspended(c)) return [];
  if (inuzukaPatrolScentNotes(c).length === INUZUKA_TRAILS.length) return INUZUKA_TRAILS.map(trail => trail.bank);
  return INUZUKA_TRAILS.filter(trail => c.flags[trail.scent.id] !== true).map(trail => trail.scent);
}

export function checkInuzukaScent(c: Campaign, id: string) {
  const trail = INUZUKA_TRAILS.find(candidate => candidate.scent.id === id);
  if (!trail || c.flags[id] === true || !canAdvanceLocalMission(c, INUZUKA_PATROL, 'faro')
    || Math.hypot(c.x - trail.scent.x, c.y - trail.scent.y) >= trail.scent.r) return;
  c.flags[id] = true;
  return trail;
}

export function inuzukaBagTrail(c: Campaign, id: string) {
  if (!canAdvanceLocalMission(c, INUZUKA_PATROL, 'faro') || inuzukaPatrolScentNotes(c).length !== INUZUKA_TRAILS.length) return;
  return INUZUKA_TRAILS.find(trail => trail.bank.id === id
    && Math.hypot(c.x - trail.bank.x, c.y - trail.bank.y) < trail.bank.r);
}

export function secureInuzukaBag(c: Campaign, id: string, choice: 'dupla' | 'guarda') {
  const trail = inuzukaBagTrail(c, id);
  const cost = choice === 'dupla' ? INUZUKA_RECOVERY_COST : 0;
  if (!trail || !inuzukaScentIsFresh(c, trail) || c.stamina < cost || !advanceLocalMission(c, INUZUKA_PATROL, 'faro')) return false;
  c.stamina -= cost;
  c.flags[REPORT_KEY] = choice;
  c.flags[ROUTE_KEY] = trail.id;
  if (choice === 'dupla') practiceWithCompanion(c, 3);
  addLog(c, choice === 'dupla' ? 'Recuperou a bolsa de cânfora em dupla.' : 'Sinalizou a bolsa de cânfora para a guarda.');
  return true;
}

export function inuzukaPatrolReport(c: Campaign) {
  const trail = INUZUKA_TRAILS.find(candidate => candidate.id === c.flags[ROUTE_KEY]);
  const choice = c.flags[REPORT_KEY];
  if (trail && (choice === 'dupla' || choice === 'guarda')) return { trail, choice };
}

export function finishInuzukaPatrol(c: Campaign) {
  const report = inuzukaPatrolReport(c);
  if (!report || c.period !== 1 || !advanceLocalMission(c, INUZUKA_PATROL, 'relato')) return;
  c.xp += INUZUKA_PATROL_REWARD.xp;
  const reputation = report.choice === 'guarda' ? 1 : 0;
  c.reputation += reputation;
  bond(c, 'kiba', { respeito: 3, confianca: 4 }, 'Seguiu o rastro de cânfora e trouxe uma posição segura da margem.');
  return { reputation, mastery: practice(c, INUZUKA_DASH, 12) };
}

export function inuzukaPatrolLabel(c: Campaign) {
  const stage = inuzukaPatrolStage(c);
  if (stage === 'concluida') return 'Concluída · A bolsa voltou ao posto';
  if (!stage) return;
  if (INUZUKA_PATROL.suspended(c)) return 'A patrulha espera a guarda liberar a floresta';
  if (stage === 'faro' && inuzukaPatrolScentNotes(c).length === INUZUKA_TRAILS.length) {
    return 'Compare os rastros no Diário e investigue a margem indicada pelas marcas mais frescas';
  }
  return INUZUKA_PATROL.steps.find(step => step.id === stage)?.label;
}
