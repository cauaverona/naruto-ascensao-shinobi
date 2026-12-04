import {
  ABURAME_GARDEN_DESK, ABURAME_GARDEN_LANES, ABURAME_GARDEN_MAP, ABURAME_GARDEN_RETURN, type GardenLane,
} from '../data/aburame-garden';
import { ABURAME_SWARM } from '../data/clan-techniques';
import { addLog, type Campaign } from '../state/campaign';
import { aburameCapacity } from './aburame-scout';
import { geninStage } from './genin';
import { woodsPatrolClosed } from './konoha-forest';
import { npcAgenda } from './npc-agenda';
import { practice, train } from './progression';
import { spendAction } from './world';

export const ABURAME_GARDEN_TITLE = 'Voo de retorno';
export const ABURAME_GARDEN_TRUST = 8;
export const ABURAME_GARDEN_COST = 3;
const VISITED = 'horto-aburame-visitado';
const DONE = 'horto-aburame-dia-concluido';
const TRIAL = 'horto-aburame-dia-voo';
const ROUTE = 'horto-aburame-rota';
const RETURNED = 'horto-aburame-recolhida';

export const aburameGardenKnown = (c: Campaign) => c.flags[VISITED] === true;
export const aburameGardenDone = (c: Campaign) => c.flags[DONE] === c.day;
export const aburameGardenWind = (c: Campaign): GardenLane => (c.day + (c.seed >>> 0) % 2) % 2 ? 'leste' : 'oeste';

export function aburameGardenOpen(c: Campaign) {
  return c.era === 'classico' && geninStage(c) === 'concluida' && !woodsPatrolClosed(c);
}

export function aburameGardenAccess(c: Campaign) {
  return c.profile.clan === 'Aburame' || (c.npcs.shino?.alive && c.npcs.shino.bond.confianca >= ABURAME_GARDEN_TRUST);
}

export function aburameGardenColony(c: Campaign) {
  const own = c.profile.clan === 'Aburame' && Object.hasOwn(c.jutsus, ABURAME_SWARM);
  return { own, available: !own || aburameCapacity(c) > 0 };
}

function near(c: Campaign, spot: { x: number; y: number; r: number }) {
  return c.map === ABURAME_GARDEN_MAP && Math.hypot(c.x - spot.x, c.y - spot.y) < spot.r;
}

export function visitAburameGarden(c: Campaign) {
  if (c.map !== ABURAME_GARDEN_MAP || aburameGardenKnown(c)) return false;
  c.flags[VISITED] = true;
  return true;
}

function trainingOpen(c: Campaign) {
  return c.period === 1 && c.actions > 0 && aburameGardenOpen(c) && aburameGardenAccess(c) && !aburameGardenDone(c);
}

export function aburameGardenTrial(c: Campaign) {
  if (c.map !== ABURAME_GARDEN_MAP || c.flags[TRIAL] !== c.day || !trainingOpen(c)) return;
  const route = c.flags[ROUTE];
  if (route !== 'oeste' && route !== 'leste') return { step: 'escolha' } as const;
  if (route !== aburameGardenWind(c)) return { step: 'recuo', route, target: ABURAME_GARDEN_LANES[route] } as const;
  if (c.flags[RETURNED] === true) return { step: 'relato', target: ABURAME_GARDEN_DESK } as const;
  return { step: 'recolha', route, target: ABURAME_GARDEN_RETURN } as const;
}

export function aburameGardenCanStart(c: Campaign) {
  return near(c, ABURAME_GARDEN_DESK) && trainingOpen(c) && !aburameGardenTrial(c)
    && npcAgenda(c).some(npc => npc.id === 'shino' && npc.map === ABURAME_GARDEN_MAP);
}

export function startAburameGardenTrial(c: Campaign) {
  if (!aburameGardenCanStart(c) || c.chakra < ABURAME_GARDEN_COST || !aburameGardenColony(c).available) return false;
  stopAburameGardenTrial(c);
  c.flags[TRIAL] = c.day;
  return true;
}

export function stopAburameGardenTrial(c: Campaign) {
  if (c.flags[TRIAL] === undefined) return false;
  delete c.flags[TRIAL];
  delete c.flags[ROUTE];
  delete c.flags[RETURNED];
  return true;
}

export function dispatchGardenScouts(c: Campaign, route: GardenLane) {
  if (aburameGardenTrial(c)?.step !== 'escolha' || !near(c, ABURAME_GARDEN_LANES[route])
    || c.chakra < ABURAME_GARDEN_COST || !aburameGardenColony(c).available) return false;
  c.flags[ROUTE] = route;
  return true;
}

export function gatherGardenScouts(c: Campaign) {
  const trial = aburameGardenTrial(c);
  if (!trial || trial.step === 'escolha' || trial.step === 'relato' || !near(c, trial.target)) return false;
  if (trial.step === 'recuo') delete c.flags[ROUTE];
  else c.flags[RETURNED] = true;
  return true;
}

export function finishAburameGardenTrial(c: Campaign) {
  if (!near(c, ABURAME_GARDEN_DESK) || aburameGardenTrial(c)?.step !== 'relato'
    || c.chakra < ABURAME_GARDEN_COST || !aburameGardenColony(c).available) return;
  c.chakra -= ABURAME_GARDEN_COST;
  train(c, 'Inteligência', .7);
  const mastery = aburameGardenColony(c).own ? practice(c, ABURAME_SWARM, 6) : 0;
  c.flags[DONE] = c.day;
  stopAburameGardenTrial(c);
  addLog(c, 'Leu a direção do vento e trouxe os batedores de volta no Horto Aburame.');
  return { mastery, nightfall: spendAction(c) };
}
