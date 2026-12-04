import {
  INUZUKA_SCENT_BOARD, INUZUKA_SCENT_STATIONS, INUZUKA_YARD_MAP, type InuzukaScentStation,
} from '../data/inuzuka-yard';
import { addLog, type Campaign } from '../state/campaign';
import { inuzukaCompanion, practiceWithCompanion } from './clan-training';
import { geninStage } from './genin';
import { woodsPatrolClosed } from './konoha-forest';
import { npcAgenda } from './npc-agenda';
import { train } from './progression';
import { spendAction } from './world';

export const INUZUKA_SCENT_TITLE = 'Pista de faro';
export const INUZUKA_YARD_TRUST = 8;
export const INUZUKA_SCENT_COST = 4;
export const INUZUKA_REFERENCE_SCENT = 'Resina de cedro e terra úmida';
const VISITED = 'canil-inuzuka-visitado';
const TRAINED = 'canil-inuzuka-treino-dia';
const TRIAL = 'canil-inuzuka-amostra-dia';

export const inuzukaYardKnown = (c: Campaign) => c.flags[VISITED] === true;
export const inuzukaYardDone = (c: Campaign) => c.flags[TRAINED] === c.day;

export function inuzukaYardOpen(c: Campaign) {
  return c.era === 'classico' && geninStage(c) === 'concluida' && !woodsPatrolClosed(c);
}

export function inuzukaYardAccess(c: Campaign) {
  return c.profile.clan === 'Inuzuka' || (c.npcs.kiba?.alive && c.npcs.kiba.bond.confianca >= INUZUKA_YARD_TRUST);
}

function near(c: Campaign, spot: { x: number; y: number; r: number }) {
  return c.map === INUZUKA_YARD_MAP && Math.hypot(c.x - spot.x, c.y - spot.y) < spot.r;
}

export function visitInuzukaYard(c: Campaign) {
  if (c.map !== INUZUKA_YARD_MAP || inuzukaYardKnown(c)) return false;
  c.flags[VISITED] = true;
  return true;
}

function practiceOpen(c: Campaign) {
  return c.period === 1 && c.actions > 0 && inuzukaYardOpen(c) && inuzukaYardAccess(c) && !inuzukaYardDone(c);
}

export function inuzukaScentActive(c: Campaign) {
  return c.map === INUZUKA_YARD_MAP && c.flags[TRIAL] === c.day && practiceOpen(c);
}

export function inuzukaScentCanStart(c: Campaign) {
  return near(c, INUZUKA_SCENT_BOARD) && practiceOpen(c) && !inuzukaScentActive(c)
    && npcAgenda(c).some(npc => npc.id === 'kiba' && npc.map === INUZUKA_YARD_MAP);
}

export function startInuzukaScent(c: Campaign) {
  if (!inuzukaScentCanStart(c) || c.stamina < INUZUKA_SCENT_COST) return false;
  stopInuzukaScent(c);
  c.flags[TRIAL] = c.day;
  return true;
}

export function stopInuzukaScent(c: Campaign) {
  if (c.flags[TRIAL] === undefined) return false;
  delete c.flags[TRIAL];
  for (const { id } of INUZUKA_SCENT_STATIONS) delete c.flags[id];
  return true;
}

export function inuzukaScentNotes(c: Campaign) {
  return INUZUKA_SCENT_STATIONS.filter(({ id }) => c.flags[id] === true);
}

function correctStation(c: Campaign) {
  return INUZUKA_SCENT_STATIONS[((c.seed >>> 0) % 2 + c.day) % 2];
}

export function inuzukaScentClue(c: Campaign, station: InuzukaScentStation) {
  return station.id === correctStation(c).id ? INUZUKA_REFERENCE_SCENT : 'Erva-doce e palha seca';
}

export function readInuzukaScent(c: Campaign, station: InuzukaScentStation) {
  if (!inuzukaScentActive(c) || !near(c, station)) return false;
  c.flags[station.id] = true;
  return true;
}

export function inuzukaYardCompanion(c: Campaign) {
  if (c.map !== INUZUKA_YARD_MAP) return;
  const companion = inuzukaCompanion(c);
  if (companion) return { name: companion.name, borrowed: false } as const;
  if (inuzukaScentActive(c)) return { name: 'Akamaru', borrowed: true } as const;
}

export function finishInuzukaScent(c: Campaign, selection: string) {
  if (!inuzukaScentActive(c) || !near(c, INUZUKA_SCENT_BOARD) || inuzukaScentNotes(c).length !== INUZUKA_SCENT_STATIONS.length
    || c.stamina < INUZUKA_SCENT_COST || !INUZUKA_SCENT_STATIONS.some(station => station.id === selection)) return;
  if (selection !== correctStation(c).id) return { matched: false } as const;
  const ownPartner = inuzukaCompanion(c);
  c.stamina -= INUZUKA_SCENT_COST;
  train(c, 'Percepção', .7);
  if (ownPartner) practiceWithCompanion(c, 2);
  c.flags[TRAINED] = c.day;
  stopInuzukaScent(c);
  addLog(c, `Confirmou a pista de faro em dupla com ${ownPartner?.name ?? 'Akamaru'}.`);
  return { matched: true, nightfall: spendAction(c), ownPartner } as const;
}
