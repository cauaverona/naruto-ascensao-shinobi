import { FUMA_RETURN } from '../data/clan-techniques';
import { FUMA_POST_MAP, FUMA_POST_RACK, FUMA_POST_RANGES, fumaPostLane } from '../data/fuma-post';
import { addLog, type Campaign } from '../state/campaign';
import { FUMA_FIELD, fumaFieldStage } from './fuma-return';
import { geninStage } from './genin';
import { npcAgenda } from './npc-agenda';
import { practice, train } from './progression';
import { spendAction } from './world';

export const FUMA_POST_TITLE = 'Circuito dos anteparos';
export const FUMA_POST_TRUST = 8;
export const FUMA_POST_COST = { madeira: 4, retorno: 7 } as const;
type Mode = keyof typeof FUMA_POST_COST;
const DAY = 'posto-fuma-dia';
const MODE = 'posto-fuma-modo';
const PROGRESS = 'posto-fuma-acertos';
const DONE = 'posto-fuma-concluido';

export const fumaPostUnlocked = (c: Campaign) => c.era === 'classico' && geninStage(c) === 'concluida';
export const fumaPostAccess = (c: Campaign) => c.profile.clan === 'Fūma'
  || (c.npcs.tenten?.alive && c.npcs.tenten.bond.confianca >= FUMA_POST_TRUST);
export const fumaPostAdvanced = (c: Campaign) => fumaFieldStage(c) === 'concluida';
export const fumaPostDone = (c: Campaign) => c.flags[DONE] === c.day;

export function fumaPostInstructor(c: Campaign) {
  return c.period === 1 && !FUMA_FIELD.suspended(c)
    && npcAgenda(c, false, c.period, FUMA_POST_MAP).some(npc => npc.id === 'tenten' && npc.map === FUMA_POST_MAP);
}

function near(c: Campaign, { x, y, r }: { x: number; y: number; r: number }) {
  return c.map === FUMA_POST_MAP && Math.hypot(c.x - x, c.y - y) < r;
}

export function fumaPostTrial(c: Campaign): {
  mode: Mode;
  hits: number;
  total: number;
  target: typeof FUMA_POST_RACK | typeof FUMA_POST_RANGES[number];
  lane: ReturnType<typeof fumaPostLane>;
} | undefined {
  if (c.map !== FUMA_POST_MAP || c.flags[DAY] !== c.day || fumaPostDone(c)) return;
  const mode = c.flags[MODE], hits = c.flags[PROGRESS];
  if (mode !== 'madeira' && mode !== 'retorno') return;
  if (mode === 'retorno' && !fumaPostAdvanced(c)) return;
  const total = mode === 'retorno' ? 3 : 2;
  if (typeof hits !== 'number' || !Number.isInteger(hits) || hits < 0 || hits > total) return;
  const next = FUMA_POST_RANGES[hits % FUMA_POST_RANGES.length];
  const target = hits === total ? FUMA_POST_RACK : next;
  return { mode, hits, total, target, lane: fumaPostLane(hits, c.day, mode === 'retorno') };
}

export function startFumaPost(c: Campaign, mode: Mode) {
  if (!near(c, FUMA_POST_RACK) || !fumaPostUnlocked(c) || !fumaPostInstructor(c) || !fumaPostAccess(c)
    || fumaPostDone(c) || fumaPostTrial(c) || c.actions < 1 || c.stamina < FUMA_POST_COST[mode]
    || (mode === 'retorno' && !fumaPostAdvanced(c))) return false;
  c.flags[DAY] = c.day;
  c.flags[MODE] = mode;
  c.flags[PROGRESS] = 0;
  return true;
}

export function stopFumaPost(c: Campaign) {
  if (c.flags[DAY] === undefined) return false;
  delete c.flags[DAY];
  delete c.flags[MODE];
  delete c.flags[PROGRESS];
  return true;
}

export function hitFumaPostRange(c: Campaign, rangeId: string) {
  const trial = fumaPostTrial(c);
  if (!trial || trial.hits === trial.total || trial.target.id !== rangeId || !near(c, trial.target)
    || !fumaPostInstructor(c) || c.actions < 1) return false;
  c.flags[PROGRESS] = trial.hits + 1;
  return true;
}

export function finishFumaPost(c: Campaign) {
  const trial = fumaPostTrial(c);
  if (!trial || trial.hits !== trial.total || !near(c, FUMA_POST_RACK)
    || !fumaPostInstructor(c) || c.actions < 1 || c.stamina < FUMA_POST_COST[trial.mode]) return;
  c.stamina -= FUMA_POST_COST[trial.mode];
  train(c, 'Bukijutsu', .7);
  const mastery = trial.mode === 'retorno' ? practice(c, FUMA_RETURN, 9) : 0;
  c.flags[DONE] = c.day;
  stopFumaPost(c);
  addLog(c, 'Completou o circuito dos anteparos no Posto Fūma.');
  return { mastery, nightfall: spendAction(c) };
}
