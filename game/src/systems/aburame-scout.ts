import { ABURAME_RETURN, ABURAME_ROUTES, type AburameRoute } from '../data/aburame-scout';
import type { MapId } from '../data/characters';
import { ABURAME_SWARM, INSECT_LIMIT } from '../data/clan-techniques';
import { addLog, type Campaign } from '../state/campaign';
import { geninStage } from './genin';
import { woodsPatrolClosed } from './konoha-forest';
import { advanceLocalMission, canAdvanceLocalMission, localMissionState } from './local-missions';
import { practice } from './progression';
import { bond } from './relations';
import { woodsSearch } from './woods-search';

export const ABURAME_DISPATCH_COST = 3;
export const ABURAME_PREP_COST = 4;
export const ABURAME_SCOUT_REWARD = { xp: 70, ryo: 55 };
const CHOSEN_ROUTE = 'aburame-travessia-verificada';

export const ABURAME_SCOUT = {
  key: 'missao-aburame-por-baixo-das-folhas',
  title: 'Por baixo das folhas',
  offerMap: 'campo',
  steps: [
    { id: 'sondagem', label: 'Envie a colônia pelas trilhas, recolha os insetos e confira uma saída de ponte na Floresta.', map: 'bosque' },
    { id: 'relato', label: 'Conte a Shino qual saída pode receber a ronda. Ele fica no Campo de Treino à tarde.', map: 'campo' },
  ],
  eligible: (c: Campaign) => c.era === 'classico' && c.profile.clan === 'Aburame'
    && Object.hasOwn(c.jutsus, ABURAME_SWARM) && geninStage(c) === 'concluida',
  suspended: (c: Campaign) => woodsPatrolClosed(c) || woodsSearch(c) === 'escolta',
  reward: { ryo: ABURAME_SCOUT_REWARD.ryo, items: {} },
} as const;

export function aburameScoutStage(c: Campaign) {
  return ABURAME_SCOUT.eligible(c) ? localMissionState(c, ABURAME_SCOUT) : undefined;
}

export function offerAburameScout(c: Campaign) {
  return c.period === 1 && canAdvanceLocalMission(c, ABURAME_SCOUT, undefined);
}

export function startAburameScout(c: Campaign) {
  return offerAburameScout(c) && advanceLocalMission(c, ABURAME_SCOUT, undefined);
}

function near(c: Campaign, spot: { x: number; y: number; r: number }) {
  return Math.hypot(c.x - spot.x, c.y - spot.y) < spot.r;
}

function deployed(c: Campaign) {
  return aburameScoutStage(c) === 'sondagem' ? ABURAME_ROUTES.filter(route => c.flags[route.launch.id] === 'enviada') : [];
}

export function aburameCapacity(c: Campaign) {
  return INSECT_LIMIT - deployed(c).length;
}

export function aburameScoutNotes(c: Campaign) {
  return ABURAME_ROUTES.filter(route => c.flags[route.launch.id] === 'recolhida');
}

export function aburameNeedsPrep(c: Campaign, route: AburameRoute) {
  return route.id === (c.seed % 2 === 0 ? 'norte' : 'sul');
}

export function aburameScoutSpots(c: Campaign, map: MapId) {
  if (map !== 'bosque' || aburameScoutStage(c) !== 'sondagem' || ABURAME_SCOUT.suspended(c)) return [];
  return [
    ...ABURAME_ROUTES.filter(route => !c.flags[route.launch.id]).map(route => route.launch),
    ...(deployed(c).length ? [ABURAME_RETURN] : aburameScoutNotes(c).map(route => route.crossing)),
  ];
}

export function dispatchAburameScouts(c: Campaign, id: string) {
  const route = ABURAME_ROUTES.find(candidate => candidate.launch.id === id);
  if (!route || c.flags[id] || !near(c, route.launch) || c.chakra < ABURAME_DISPATCH_COST || !aburameCapacity(c)
    || !canAdvanceLocalMission(c, ABURAME_SCOUT, 'sondagem')) return false;
  c.chakra -= ABURAME_DISPATCH_COST;
  c.flags[id] = 'enviada';
  return true;
}

export function collectAburameScouts(c: Campaign) {
  if (!near(c, ABURAME_RETURN) || !canAdvanceLocalMission(c, ABURAME_SCOUT, 'sondagem')) return [];
  const scouts = deployed(c);
  for (const route of scouts) c.flags[route.launch.id] = 'recolhida';
  if (scouts.length) addLog(c, 'Recolheu os insetos e anotou os sinais das margens.');
  return scouts;
}

export function verifyAburameRoute(c: Campaign, id: string) {
  const route = aburameScoutNotes(c).find(candidate => candidate.crossing.id === id);
  if (!route || deployed(c).length || !near(c, route.crossing)) return false;
  const cost = aburameNeedsPrep(c, route) ? ABURAME_PREP_COST : 0;
  if (c.stamina < cost || !advanceLocalMission(c, ABURAME_SCOUT, 'sondagem')) return false;
  c.stamina -= cost;
  c.flags[CHOSEN_ROUTE] = route.id;
  return true;
}

export function aburameChosenRoute(c: Campaign) {
  return ABURAME_ROUTES.find(route => route.id === c.flags[CHOSEN_ROUTE]);
}

export function finishAburameScout(c: Campaign) {
  if (c.period !== 1 || !aburameChosenRoute(c) || !advanceLocalMission(c, ABURAME_SCOUT, 'relato')) return;
  c.xp += ABURAME_SCOUT_REWARD.xp;
  bond(c, 'shino', { respeito: 3, confianca: 4 }, 'Trouxe a colônia de volta e confirmou uma passagem para a ronda.');
  return { mastery: practice(c, ABURAME_SWARM, 12) };
}

export function aburameScoutLabel(c: Campaign) {
  const stage = aburameScoutStage(c);
  if (!stage) return;
  if (stage === 'concluida') return 'Concluída · Rota de ronda registrada por Shino';
  if (ABURAME_SCOUT.suspended(c)) return 'Aguarde a guarda liberar o acesso à floresta';
  if (stage === 'sondagem' && deployed(c).length) return 'Recolha os batedores na pedra de retorno antes de verificar a passagem';
  if (stage === 'sondagem' && aburameScoutNotes(c).length) return 'Confira uma saída já reconhecida ou investigue a outra trilha';
  return ABURAME_SCOUT.steps.find(step => step.id === stage)?.label;
}
