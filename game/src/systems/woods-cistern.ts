import type { MapId } from '../data/characters';
import { HOZUKI_WATER } from '../data/clan-techniques';
import { JUTSUS } from '../data/jutsus';
import {
  CISTERN_DRAIN, CISTERN_MOUTH, CISTERN_RECORD, CISTERN_REST, CISTERN_WHEEL, HOZUKI_GALLERY, HOZUKI_SLIT, onCisternFloor,
} from '../data/woods-cistern';
import { maxVitals } from '../data/stats';
import { addLog, type Campaign } from '../state/campaign';
import { geninStage } from './genin';
import { woodsPatrolClosed, woodsSupply } from './konoha-forest';
import { advanceLocalMission, canAdvanceLocalMission, localMissionState } from './local-missions';
import { practice } from './progression';
import { woodsSearch } from './woods-search';

const DRAIN = 'cisterna-alivio';
const LOWERED = 'cisterna-galeria-seca';
const RECORD = 'cisterna-registro-lido';
const REST_DAY = 'cisterna-dia-descanso';
export const CISTERN_REST_LIMIT = 12;
export const CISTERN_RECORD_XP = 45;

export function cisternDrained(c: Campaign) { return c.flags[LOWERED] === true; }
export function cisternDrainOpen(c: Campaign) { return c.flags[DRAIN] === true; }
export function cisternRecordRead(c: Campaign) { return c.flags[RECORD] === true; }

function nearSpot(c: Campaign, spot: { x: number; y: number; r: number }) {
  return Math.hypot(c.x - spot.x, c.y - spot.y) < spot.r;
}

function cisternAccessClosed(c: Campaign) {
  return woodsPatrolClosed(c) || woodsSearch(c) === 'escolta';
}

export function cisternEntranceKnown(c: Campaign) {
  return c.seen.includes('cisterna') || woodsSupply(c) === 'concluida' || !!hozukiCisternStage(c);
}

export function cisternEntranceAvailable(c: Campaign) {
  return !cisternAccessClosed(c) && cisternEntranceKnown(c);
}

export function canEnterCistern(c: Campaign) {
  return c.map === 'bosque' && cisternEntranceAvailable(c) && nearSpot(c, CISTERN_MOUTH);
}

function atCisternSpot(c: Campaign, spot: { x: number; y: number; r: number }) {
  return c.map === 'cisterna' && onCisternFloor(c.x, c.y, cisternDrained(c)) && nearSpot(c, spot);
}

export function openCisternDrain(c: Campaign) {
  if (!atCisternSpot(c, CISTERN_DRAIN) || cisternDrainOpen(c) || cisternDrained(c)) return false;
  c.flags[DRAIN] = true;
  return true;
}

export function lowerCisternWater(c: Campaign) {
  if (!atCisternSpot(c, CISTERN_WHEEL) || !cisternDrainOpen(c) || cisternDrained(c)) return false;
  c.flags[LOWERED] = true;
  addLog(c, 'A galeria seca voltou a ficar acessível na cisterna da patrulha.');
  return true;
}

export function readCisternRecord(c: Campaign) {
  if (!cisternDrained(c) || !atCisternSpot(c, CISTERN_RECORD) || cisternRecordRead(c)) return false;
  c.flags[RECORD] = true;
  c.xp += CISTERN_RECORD_XP;
  addLog(c, 'Leu o registro de cheias da antiga patrulha de Konoha.');
  return true;
}

export function cisternRestUsed(c: Campaign) { return c.flags[REST_DAY] === c.day; }

export function cisternRestAmount(c: Campaign) {
  if (!cisternDrained(c) || !atCisternSpot(c, CISTERN_REST) || cisternRestUsed(c)) return 0;
  return Math.max(0, Math.min(CISTERN_REST_LIMIT, maxVitals(c.stats).stamina - c.stamina));
}

export function restInCistern(c: Campaign) {
  const amount = cisternRestAmount(c);
  if (amount <= 0) return 0;
  c.flags[REST_DAY] = c.day;
  c.stamina += amount;
  return amount;
}

export function cisternJournal(c: Campaign) {
  if (!c.seen.includes('cisterna')) return;
  if (cisternRecordRead(c)) return cisternRestUsed(c) ? 'Registro lido · Descanso usado hoje' : 'Registro lido · Banco seco disponível';
  if (cisternDrained(c)) return 'Galeria aberta · Confira o registro da patrulha';
  return cisternDrainOpen(c) ? 'Comporta aberta · Acione o volante da galeria' : 'Passagem alagada · Examine a placa de manutenção';
}

const RECOVERY = 'hozuki-cilindro-via';
export const HOZUKI_CISTERN_COST = JUTSUS[HOZUKI_WATER].chakraCost;
export const HOZUKI_CISTERN_REWARD = { xp: 75, ryo: 55 };
export const HOZUKI_CISTERN = {
  key: 'missao-hozuki-cilindro-da-cheia',
  title: 'O cilindro da cheia',
  offerMap: 'torre',
  steps: [
    { id: 'busca', label: 'Recupere o cilindro na cisterna da Floresta de Konoha.', map: 'cisterna' },
    { id: 'relato', label: 'Leve o cilindro e a leitura do lacre a Aki, na Torre do Hokage.', map: 'torre' },
  ],
  eligible: (c: Campaign) => c.era === 'classico' && c.profile.clan === 'Hōzuki'
    && geninStage(c) === 'concluida' && Object.hasOwn(c.jutsus, HOZUKI_WATER),
  suspended: cisternAccessClosed,
  reward: { ryo: HOZUKI_CISTERN_REWARD.ryo, items: {} },
} as const;

export function hozukiCisternStage(c: Campaign) {
  if (HOZUKI_CISTERN.eligible(c)) return localMissionState(c, HOZUKI_CISTERN);
}

export function offerHozukiCistern(c: Campaign) {
  return canAdvanceLocalMission(c, HOZUKI_CISTERN, undefined);
}

export function startHozukiCistern(c: Campaign) {
  return advanceLocalMission(c, HOZUKI_CISTERN, undefined);
}

export function hozukiCisternSpots(c: Campaign, map: MapId) {
  if (map !== 'cisterna' || hozukiCisternStage(c) !== 'busca' || HOZUKI_CISTERN.suspended(c)) return [];
  return cisternDrained(c) ? [HOZUKI_SLIT, HOZUKI_GALLERY] : [HOZUKI_SLIT];
}

export function recoverHozukiCylinder(c: Campaign, id: string) {
  const bySlit = id === HOZUKI_SLIT.id;
  const spot = hozukiCisternSpots(c, c.map).find(candidate => candidate.id === id);
  const cost = bySlit ? HOZUKI_CISTERN_COST : 0;
  if (!spot || !atCisternSpot(c, spot) || c.chakra < cost || !advanceLocalMission(c, HOZUKI_CISTERN, 'busca')) return false;
  c.chakra -= cost;
  c.flags[RECOVERY] = bySlit ? 'fresta' : 'galeria';
  addLog(c, 'Recuperou o cilindro de Kiri e preservou o lacre para Aki examinar.');
  return true;
}

export function hozukiRecovery(c: Campaign) {
  const method = c.flags[RECOVERY];
  return method === 'fresta' || method === 'galeria' ? method : undefined;
}

export function finishHozukiCistern(c: Campaign, reading: string) {
  if (reading !== 'original' || !hozukiRecovery(c) || !advanceLocalMission(c, HOZUKI_CISTERN, 'relato')) return;
  c.xp += HOZUKI_CISTERN_REWARD.xp;
  c.reputation++;
  return { mastery: practice(c, HOZUKI_WATER, 12) };
}

export function hozukiCisternLabel(c: Campaign) {
  const stage = hozukiCisternStage(c);
  if (!stage) return;
  if (stage === 'concluida') return 'Concluída · Registro preservado no arquivo da Torre';
  if (HOZUKI_CISTERN.suspended(c)) return 'Aguarde a reabertura da trilha da cisterna';
  return HOZUKI_CISTERN.steps.find(step => step.id === stage)?.label;
}
