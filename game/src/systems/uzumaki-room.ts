import { UZUMAKI_SEAL } from '../data/clan-techniques';
import {
  SEAL_ROOM_CASE, SEAL_ROOM_INDEX, SEAL_ROOM_MAP, SEAL_ROOM_MODES, SEAL_ROOM_TRACE, type SealRoomMode, type SealRoomMold,
} from '../data/uzumaki-room';
import { addLog, type Campaign } from '../state/campaign';
import { geninStage } from './genin';
import { towerAdministration } from './hokage-tower';
import { practice, train } from './progression';
import { uzumakiArchiveStage } from './uzumaki-archive';
import { spendAction } from './world';

const VISITED = 'sala-selos-visitada';
const DONE = 'sala-selos-dia-concluido';
const DAY = 'sala-selos-dia-trabalho';
const MODE = 'sala-selos-modelo';
const TRACED = 'sala-selos-tracado';

export const sealRoomKnown = (c: Campaign) => c.flags[VISITED] === true;
export const sealRoomDone = (c: Campaign) => c.flags[DONE] === c.day;
export const sealRoomUnlocked = (c: Campaign) => c.era === 'classico' && geninStage(c) === 'concluida' && towerAdministration(c) !== 'emergencia';
export const sealRoomRestoration = (c: Campaign) => uzumakiArchiveStage(c) === 'concluida';

export function visitSealRoom(c: Campaign) {
  if (c.map !== SEAL_ROOM_MAP || sealRoomKnown(c)) return false;
  c.flags[VISITED] = true;
  return true;
}

function near(c: Campaign, spot: { x: number; y: number; r: number }) {
  return c.map === SEAL_ROOM_MAP && Math.hypot(c.x - spot.x, c.y - spot.y) < spot.r;
}

function practiceOpen(c: Campaign) {
  return c.period === 1 && c.actions > 0 && sealRoomUnlocked(c) && !sealRoomDone(c);
}

export function sealRoomTrial(c: Campaign): { mode: SealRoomMode; step: 'tracar' | 'aferir'; target: typeof SEAL_ROOM_TRACE } | undefined {
  if (c.map !== SEAL_ROOM_MAP || c.flags[DAY] !== c.day || !practiceOpen(c)) return;
  const mode = c.flags[MODE];
  if (mode !== 'conservacao' && (mode !== 'restauro' || !sealRoomRestoration(c))) return;
  return c.flags[TRACED] === true ? { mode, step: 'aferir', target: SEAL_ROOM_CASE } : { mode, step: 'tracar', target: SEAL_ROOM_TRACE };
}

export function sealRoomBrief(c: Campaign, mode: SealRoomMode): { goal: string; mold: SealRoomMold } {
  const leaking = (c.day + (c.seed >>> 0) % 2) % 2 === (mode === 'restauro' ? 0 : 1);
  return leaking
    ? { goal: 'A amostra acumulou chakra. Deixe o excesso sair enquanto o papel descansa.', mold: 'intervalos' }
    : { goal: 'A umidade entrou pelas bordas. Isole completamente o papel antes de guardar.', mold: 'anel' };
}

export function startSealRoomTrial(c: Campaign, mode: SealRoomMode) {
  if (!near(c, SEAL_ROOM_INDEX) || !practiceOpen(c) || sealRoomTrial(c)
    || (mode === 'restauro' && !sealRoomRestoration(c)) || c.chakra < SEAL_ROOM_MODES[mode].chakra) return false;
  stopSealRoomTrial(c);
  c.flags[DAY] = c.day;
  c.flags[MODE] = mode;
  return true;
}

export function stopSealRoomTrial(c: Campaign) {
  if (c.flags[DAY] === undefined) return false;
  delete c.flags[DAY];
  delete c.flags[MODE];
  delete c.flags[TRACED];
  return true;
}

export function checkSealRoomMold(c: Campaign, mold: SealRoomMold) {
  const trial = sealRoomTrial(c);
  if (trial?.step !== 'tracar' || !near(c, SEAL_ROOM_TRACE)) return;
  return { matches: sealRoomBrief(c, trial.mode).mold === mold };
}

export function recordSealRoomTrace(c: Campaign, mold: SealRoomMold, score: number) {
  const trial = sealRoomTrial(c);
  if (!trial || !checkSealRoomMold(c, mold)?.matches || !Number.isFinite(score) || score < 0 || score > 1) return;
  if (score < SEAL_ROOM_MODES[trial.mode].pass) return { passed: false } as const;
  c.flags[TRACED] = true;
  return { passed: true } as const;
}

export function finishSealRoomTrial(c: Campaign) {
  const trial = sealRoomTrial(c);
  if (trial?.step !== 'aferir' || !near(c, SEAL_ROOM_CASE)) return;
  const setup = SEAL_ROOM_MODES[trial.mode];
  if (c.chakra < setup.chakra) return;
  c.chakra -= setup.chakra;
  train(c, 'Fūinjutsu', setup.training);
  const mastery = setup.mastery ? practice(c, UZUMAKI_SEAL, setup.mastery) : 0;
  c.flags[DONE] = c.day;
  stopSealRoomTrial(c);
  addLog(c, `Concluiu ${setup.title.toLocaleLowerCase('pt-BR')} na Sala dos Selos.`);
  return { mastery, nightfall: spendAction(c) };
}
