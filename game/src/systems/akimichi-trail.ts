import { AKIMICHI_BLOCK, AKIMICHI_CART, AKIMICHI_LOG, AKIMICHI_WEDGE } from '../data/akimichi-trail';
import type { MapId } from '../data/characters';
import { AKIMICHI_ROLL } from '../data/clan-techniques';
import { JUTSUS } from '../data/jutsus';
import { addLog, type Campaign } from '../state/campaign';
import { geninStage } from './genin';
import { woodsPatrolClosed } from './konoha-forest';
import { advanceLocalMission, canAdvanceLocalMission, localMissionState } from './local-missions';
import { practice } from './progression';
import { bond } from './relations';
import { woodsSouthTrailBusy } from './woods-search';

const roll = JUTSUS[AKIMICHI_ROLL];
const WEDGE_KEY = 'akimichi-trilha-calco';
const METHOD_KEY = 'akimichi-trilha-metodo';

export const AKIMICHI_TRAIL_COST = { chakra: roll.chakraCost, stamina: roll.staminaCost, reserve: roll.reservePower?.remaining ?? 0 };
export const AKIMICHI_TRAIL_REWARD = { xp: 80, ryo: 60 };
export const AKIMICHI_TRAIL = {
  key: 'missao-akimichi-trilha-do-abastecimento',
  title: 'A trilha do abastecimento',
  offerMap: 'campo',
  steps: [
    { id: 'passagem', label: 'Examine o tronco no caminho da ponte sul, pelo lado oeste da Floresta de Konoha.', map: 'bosque' },
    { id: 'conferencia', label: 'Atravesse a ponte sul e confira a carroça de mantimentos.', map: 'bosque' },
    { id: 'relato', label: 'Conte a Chōji o que encontrou. Ele treina no Campo à tarde.', map: 'campo' },
  ],
  eligible: (c: Campaign) => c.era === 'classico' && c.profile.clan === 'Akimichi'
    && Object.hasOwn(c.jutsus, AKIMICHI_ROLL) && geninStage(c) === 'concluida',
  suspended: (c: Campaign) => woodsPatrolClosed(c) || woodsSouthTrailBusy(c),
  reward: { ryo: AKIMICHI_TRAIL_REWARD.ryo, items: { onigiri: 1 } },
} as const;

export function akimichiTrailStage(c: Campaign) {
  if (AKIMICHI_TRAIL.eligible(c)) return localMissionState(c, AKIMICHI_TRAIL);
}

export function offerAkimichiTrail(c: Campaign) {
  return c.period === 1 && canAdvanceLocalMission(c, AKIMICHI_TRAIL, undefined);
}

export function startAkimichiTrail(c: Campaign) {
  return offerAkimichiTrail(c) && advanceLocalMission(c, AKIMICHI_TRAIL, undefined);
}

export function akimichiLogBlocking(c: Campaign) {
  return akimichiTrailStage(c) === 'passagem' && !AKIMICHI_TRAIL.suspended(c);
}

export function akimichiWedgeState(c: Campaign) {
  const state = c.flags[WEDGE_KEY];
  if (state === 'procurar' || state === 'recolhido') return state;
}

export function akimichiTrailMethod(c: Campaign) {
  const state = c.flags[METHOD_KEY];
  if (state === 'impulso' || state === 'calco') return state;
}

export function akimichiTrailSpots(c: Campaign, area: MapId) {
  if (area !== 'bosque' || AKIMICHI_TRAIL.suspended(c)) return [];
  const stage = akimichiTrailStage(c);
  if (stage === 'passagem') return akimichiWedgeState(c) === 'procurar' ? [AKIMICHI_LOG, AKIMICHI_WEDGE] : [AKIMICHI_LOG];
  if (stage === 'conferencia') return [AKIMICHI_CART];
  return [];
}

function near(c: Campaign, { x, y, r }: { x: number; y: number; r: number }) {
  return Math.hypot(c.x - x, c.y - y) < r;
}

function atLog(c: Campaign) { return c.x < AKIMICHI_BLOCK.x && near(c, AKIMICHI_LOG); }

export function planAkimichiWedge(c: Campaign) {
  if (akimichiWedgeState(c) || !atLog(c) || !canAdvanceLocalMission(c, AKIMICHI_TRAIL, 'passagem')) return false;
  c.flags[WEDGE_KEY] = 'procurar';
  return true;
}

export function collectAkimichiWedge(c: Campaign) {
  if (akimichiWedgeState(c) !== 'procurar' || !near(c, AKIMICHI_WEDGE)
    || !canAdvanceLocalMission(c, AKIMICHI_TRAIL, 'passagem')) return false;
  c.flags[WEDGE_KEY] = 'recolhido';
  return true;
}

export function canClearAkimichiLog(c: Campaign, method: 'impulso' | 'calco') {
  const { chakra, stamina, reserve } = AKIMICHI_TRAIL_COST;
  if (!atLog(c) || c.chakra < chakra || !canAdvanceLocalMission(c, AKIMICHI_TRAIL, 'passagem')) return false;
  return method === 'impulso' ? c.stamina >= stamina + reserve
    : c.stamina >= stamina && akimichiWedgeState(c) === 'recolhido';
}

export function clearAkimichiLog(c: Campaign, method: 'impulso' | 'calco') {
  if (!canClearAkimichiLog(c, method) || !advanceLocalMission(c, AKIMICHI_TRAIL, 'passagem')) return false;
  c.chakra -= AKIMICHI_TRAIL_COST.chakra;
  c.stamina -= AKIMICHI_TRAIL_COST.stamina;
  c.flags[METHOD_KEY] = method;
  return true;
}

export function inspectAkimichiCart(c: Campaign) {
  if (!near(c, AKIMICHI_CART) || !advanceLocalMission(c, AKIMICHI_TRAIL, 'conferencia')) return false;
  addLog(c, 'Abriu a passagem da ponte sul e conferiu os mantimentos da patrulha.');
  return true;
}

export function finishAkimichiTrail(c: Campaign) {
  if (c.period !== 1 || !advanceLocalMission(c, AKIMICHI_TRAIL, 'relato')) return;
  c.xp += AKIMICHI_TRAIL_REWARD.xp;
  bond(c, 'choji', { confianca: 4, respeito: 3 }, 'Abriu a trilha e conferiu a carga da patrulha.');
  return { mastery: practice(c, AKIMICHI_ROLL, 12) };
}

export function akimichiTrailLabel(c: Campaign) {
  const stage = akimichiTrailStage(c);
  if (!stage) return;
  if (stage === 'concluida') return 'Concluída · Mantimentos conferidos com Chōji';
  if (woodsSouthTrailBusy(c)) return 'A ronda está usando a trilha sul. Retome depois da escolta.';
  if (AKIMICHI_TRAIL.suspended(c)) return 'Aguarde a reabertura da trilha da floresta';
  if (stage === 'passagem') {
    const wedge = akimichiWedgeState(c);
    if (wedge === 'procurar') return 'Recolha o calço de madeira na clareira.';
    if (wedge === 'recolhido') return 'Volte ao tronco e use o calço para dar apoio ao Tanque Humano.';
  }
  return AKIMICHI_TRAIL.steps.find(step => step.id === stage)?.label;
}
