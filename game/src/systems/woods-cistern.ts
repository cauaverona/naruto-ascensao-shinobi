import { CISTERN_DRAIN, CISTERN_MOUTH, CISTERN_RECORD, CISTERN_REST, CISTERN_WHEEL, onCisternFloor } from '../data/woods-cistern';
import { maxVitals } from '../data/stats';
import { addLog, type Campaign } from '../state/campaign';
import { woodsPatrolClosed, woodsSupply } from './konoha-forest';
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

export function cisternEntranceAvailable(c: Campaign) {
  return woodsSupply(c) === 'concluida' && !woodsPatrolClosed(c) && woodsSearch(c) !== 'escolta';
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
