import { HOZUKI_WATER } from '../data/clan-techniques';
import { CISTERN_FLOW_RACK, CISTERN_FLOW_WEIR, type CisternFlowReading } from '../data/cistern-flow';
import { onCisternFloor } from '../data/woods-cistern';
import { addLog, type Campaign } from '../state/campaign';
import { geninStage } from './genin';
import { practice, train } from './progression';
import { HOZUKI_CISTERN, HOZUKI_CISTERN_COST, cisternDrained, hozukiCisternStage } from './woods-cistern';
import { spendAction } from './world';

export const CISTERN_FLOW_TITLE = 'Exercício de vazão';
export const CISTERN_FLOW_COSTS = {
  leitura: { stamina: 3, chakra: 0 },
  fluidez: { stamina: 0, chakra: HOZUKI_CISTERN_COST },
} as const;
type Mode = keyof typeof CISTERN_FLOW_COSTS;
const DAY = 'cisterna-vazao-dia';
const MODE = 'cisterna-vazao-modo';
const ALIGNED = 'cisterna-vazao-alinhada';
const DONE = 'cisterna-vazao-concluida';

export const cisternFlowUnlocked = (c: Campaign) => c.era === 'classico' && geninStage(c) === 'concluida';
export const cisternFlowDone = (c: Campaign) => c.flags[DONE] === c.day;
export const cisternFlowAdvanced = (c: Campaign) => hozukiCisternStage(c) === 'concluida';

function inRange(c: Campaign, spot: { x: number; y: number; r: number }) {
  return c.map === 'cisterna' && onCisternFloor(c.x, c.y, cisternDrained(c))
    && Math.hypot(c.x - spot.x, c.y - spot.y) < spot.r;
}

export function cisternFlowOpen(c: Campaign) {
  return cisternFlowUnlocked(c) && c.period === 1 && c.actions > 0 && !HOZUKI_CISTERN.suspended(c);
}

function flowReadings(day: number, mode: Mode): CisternFlowReading[] {
  const basic = ([0, 1, 2] as const).map(index => ({ level: (day + index) % 3, drift: 0 }));
  if (mode === 'leitura') return basic;
  const alternating = day % 2 ? 1 : -1;
  return [
    { level: 1, drift: alternating }, basic[2], { level: 1, drift: -alternating }, basic[0],
  ];
}

export function cisternFlowTrial(c: Campaign): {
  mode: Mode;
  aligned: boolean;
  target: typeof CISTERN_FLOW_RACK | typeof CISTERN_FLOW_WEIR;
  readings: CisternFlowReading[];
} | undefined {
  if (c.map !== 'cisterna' || c.flags[DAY] !== c.day || cisternFlowDone(c)) return;
  const mode = c.flags[MODE];
  if (mode !== 'leitura' && (mode !== 'fluidez' || !cisternFlowAdvanced(c))) return;
  const aligned = c.flags[ALIGNED] === true;
  return { mode, aligned, target: aligned ? CISTERN_FLOW_RACK : CISTERN_FLOW_WEIR, readings: flowReadings(c.day, mode) };
}

export function startCisternFlow(c: Campaign, mode: Mode) {
  const cost = CISTERN_FLOW_COSTS[mode];
  if (!inRange(c, CISTERN_FLOW_RACK) || !cisternFlowOpen(c) || cisternFlowDone(c) || cisternFlowTrial(c)
    || c.chakra < cost.chakra || c.stamina < cost.stamina || (mode === 'fluidez' && !cisternFlowAdvanced(c))) return false;
  c.flags[DAY] = c.day;
  c.flags[MODE] = mode;
  c.flags[ALIGNED] = false;
  return true;
}

export function stopCisternFlow(c: Campaign) {
  if (c.flags[DAY] === undefined) return false;
  delete c.flags[DAY];
  delete c.flags[MODE];
  delete c.flags[ALIGNED];
  return true;
}

export function alignCisternFlow(c: Campaign, answers: readonly number[]) {
  const trial = cisternFlowTrial(c);
  if (!trial || trial.aligned || !inRange(c, CISTERN_FLOW_WEIR) || !cisternFlowOpen(c)
    || answers.length !== trial.readings.length
    || trial.readings.some(({ level, drift }, index) => answers[index] !== level + drift)) return false;
  c.flags[ALIGNED] = true;
  return true;
}

export function finishCisternFlow(c: Campaign) {
  const trial = cisternFlowTrial(c);
  if (!trial?.aligned || !inRange(c, CISTERN_FLOW_RACK) || !cisternFlowOpen(c)) return;
  const cost = CISTERN_FLOW_COSTS[trial.mode];
  if (c.chakra < cost.chakra || c.stamina < cost.stamina) return;
  c.chakra -= cost.chakra;
  c.stamina -= cost.stamina;
  train(c, trial.mode === 'fluidez' ? 'Controle de chakra' : 'Percepção', .7);
  const mastery = trial.mode === 'fluidez' ? practice(c, HOZUKI_WATER, 9) : 0;
  c.flags[DONE] = c.day;
  stopCisternFlow(c);
  addLog(c, 'Estabilizou a corrente no exercício da cisterna.');
  return { mastery, nightfall: spendAction(c) };
}
