import { KAGUYA_SPUR } from '../data/clan-techniques';
import { KAGUYA_DRILL_MAP, KAGUYA_DRILL_RACK, KAGUYA_DRILL_REST, braceSide, type BraceLoad, type BraceSide } from '../data/kaguya-drill';
import { hospital } from './hospital';
import { addLog, type Campaign } from '../state/campaign';
import { geninStage } from './genin';
import { KAGUYA_BRACE_COST, canUseKaguyaSpur, kaguyaRescueStage } from './kaguya-brace';
import { practice, train } from './progression';
import { spendAction } from './world';

export const KAGUYA_DRILL_TITLE = 'Exercício da maca';
export const KAGUYA_DRILL_COSTS = { ferramentas: { stamina: 4, hp: 0 }, espora: KAGUYA_BRACE_COST } as const;
type Mode = keyof typeof KAGUYA_DRILL_COSTS;
const DAY = 'kaguya-treino-dia';
const MODE = 'kaguya-treino-modo';
const CARRY = 'kaguya-treino-carregando';
const DONE = 'kaguya-treino-concluido';

export const kaguyaDrillUnlocked = (c: Campaign) => c.era === 'classico' && geninStage(c) === 'concluida';
export const kaguyaDrillDone = (c: Campaign) => c.flags[DONE] === c.day;
export const kaguyaDrillAdvanced = (c: Campaign) => kaguyaRescueStage(c) === 'concluida';
export const kaguyaRoomOpen = (c: Campaign) => kaguyaDrillUnlocked(c) && hospital(c).state === 'aberto';
export const kaguyaDrillOpen = (c: Campaign) => kaguyaRoomOpen(c) && c.period === 1 && c.actions > 0;

function near(c: Campaign, { x, y, r }: { x: number; y: number; r: number }) {
  return c.map === KAGUYA_DRILL_MAP && Math.hypot(c.x - x, c.y - y) < r;
}

function loads(day: number, mode: Mode): BraceLoad[] {
  const series: BraceLoad[] = [[3, 1], [2, 2], [1, 3]];
  const offset = day % series.length;
  const order = [...series.slice(offset), ...series.slice(0, offset)];
  if (mode === 'espora') order.push(day % 2 ? [2, 1] : [1, 2]);
  return order;
}

export function kaguyaDrillProgress(c: Campaign): {
  mode: Mode;
  carrying: boolean;
  target: typeof KAGUYA_DRILL_RACK | typeof KAGUYA_DRILL_REST;
  loads: BraceLoad[];
} | undefined {
  if (c.flags[DAY] !== c.day || kaguyaDrillDone(c)) return;
  const mode = c.flags[MODE];
  if (mode !== 'ferramentas' && (mode !== 'espora' || !kaguyaDrillAdvanced(c))) return;
  const carrying = c.flags[CARRY] === true;
  return { mode, carrying, target: carrying ? KAGUYA_DRILL_REST : KAGUYA_DRILL_RACK, loads: loads(c.day, mode) };
}

export const kaguyaDrill = (c: Campaign) => c.map === KAGUYA_DRILL_MAP ? kaguyaDrillProgress(c) : undefined;

export function startKaguyaDrill(c: Campaign, mode: Mode) {
  if (!near(c, KAGUYA_DRILL_RACK) || !kaguyaDrillOpen(c) || kaguyaDrillDone(c) || kaguyaDrill(c)
    || c.stamina < KAGUYA_DRILL_COSTS[mode].stamina
    || (mode === 'espora' && (!kaguyaDrillAdvanced(c) || !canUseKaguyaSpur(c)))) return false;
  c.flags[DAY] = c.day;
  c.flags[MODE] = mode;
  c.flags[CARRY] = false;
  return true;
}

export function stopKaguyaDrill(c: Campaign) {
  if (c.flags[DAY] === undefined) return false;
  delete c.flags[DAY];
  delete c.flags[MODE];
  delete c.flags[CARRY];
  return true;
}

export function braceKaguyaDrill(c: Campaign, answers: readonly BraceSide[]) {
  const trial = kaguyaDrill(c);
  if (!trial || trial.carrying || !near(c, KAGUYA_DRILL_RACK) || !kaguyaDrillOpen(c)
    || answers.length !== trial.loads.length || trial.loads.some((load, index) => braceSide(load) !== answers[index])
    || (trial.mode === 'espora' && !canUseKaguyaSpur(c))) return false;
  c.flags[CARRY] = true;
  return true;
}

export function finishKaguyaDrill(c: Campaign) {
  const trial = kaguyaDrill(c);
  if (!trial?.carrying || !near(c, KAGUYA_DRILL_REST) || !kaguyaDrillOpen(c)) return;
  const { stamina, hp } = KAGUYA_DRILL_COSTS[trial.mode];
  if (c.stamina < stamina || (trial.mode === 'espora' && !canUseKaguyaSpur(c))) return;
  c.stamina -= stamina;
  c.hp -= hp;
  train(c, trial.mode === 'espora' ? 'Taijutsu' : 'Força', .7);
  const mastery = trial.mode === 'espora' ? practice(c, KAGUYA_SPUR, 9) : 0;
  c.flags[DONE] = c.day;
  stopKaguyaDrill(c);
  addLog(c, 'Equilibrou e transportou a maca de treino na Sala de Resgate do Hospital.');
  return { mastery, nightfall: spendAction(c) };
}

export const kaguyaDrillCarrying = (c: Campaign) =>
  c.map === KAGUYA_DRILL_MAP && c.flags[DAY] === c.day && c.flags[CARRY] === true;
