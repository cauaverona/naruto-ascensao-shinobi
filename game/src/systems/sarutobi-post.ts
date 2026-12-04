import { SARUTOBI_EMBERS } from '../data/clan-techniques';
import { SARUTOBI_POST_BOOK, SARUTOBI_POST_LENS, SARUTOBI_POST_MAP, SARUTOBI_POST_REPLY, type SarutobiPostMode } from '../data/sarutobi-post';
import { addLog, type Campaign } from '../state/campaign';
import { geninStage } from './genin';
import { woodsPatrolClosed } from './konoha-forest';
import { practice, train } from './progression';
import { SARUTOBI_FIELD_COST, sarutobiSignalStage } from './sarutobi-signal';
import { spendAction } from './world';

export const SARUTOBI_POST_TITLE = 'Turno de vigília';
export const SARUTOBI_POST_COSTS = {
  lanterna: { stamina: 4, chakra: 0, size: 3 },
  brasa: { stamina: 0, chakra: SARUTOBI_FIELD_COST, size: 4 },
} as const;
const VISITED = 'posto-sarutobi-visitado';
const DAY = 'posto-sarutobi-dia-turno';
const DONE = 'posto-sarutobi-dia-concluido';
const MODE = 'posto-sarutobi-modo';
const SIGNAL = 'posto-sarutobi-codigo';
const REPLY = 'posto-sarutobi-resposta';

export type SignalPulse = 'ponto' | 'traco' | 'duplo';
const PULSES = ['ponto', 'traco', 'duplo'] as const;

export const sarutobiPostKnown = (c: Campaign) => c.flags[VISITED] === true;
export const sarutobiPostDone = (c: Campaign) => c.flags[DONE] === c.day;
export const sarutobiPostAdvanced = (c: Campaign) => sarutobiSignalStage(c) === 'concluida';
export const sarutobiPostOpen = (c: Campaign) => c.era === 'classico' && geninStage(c) === 'concluida' && !woodsPatrolClosed(c);

export function visitSarutobiPost(c: Campaign) {
  if (c.map !== SARUTOBI_POST_MAP || sarutobiPostKnown(c)) return false;
  c.flags[VISITED] = true;
  return true;
}

function near(c: Campaign, spot: { x: number; y: number; r: number }) {
  return c.map === SARUTOBI_POST_MAP && Math.hypot(c.x - spot.x, c.y - spot.y) < spot.r;
}

function trainingOpen(c: Campaign) {
  return c.period === 1 && c.actions > 0 && sarutobiPostOpen(c) && !sarutobiPostDone(c);
}

function readCode(value: unknown, size: number): SignalPulse[] | undefined {
  if (typeof value !== 'string') return;
  const parts = value.split(',');
  if (parts.length === size && parts.every((symbol): symbol is SignalPulse => PULSES.some(pulse => pulse === symbol))) return parts;
}

export function sarutobiPostTrial(c: Campaign): {
  mode: SarutobiPostMode;
  code: SignalPulse[];
  copied: boolean;
  target: typeof SARUTOBI_POST_REPLY;
} | undefined {
  if (c.map !== SARUTOBI_POST_MAP || c.flags[DAY] !== c.day || !trainingOpen(c)) return;
  const mode = c.flags[MODE];
  if (mode !== 'lanterna' && (mode !== 'brasa' || !sarutobiPostAdvanced(c))) return;
  const code = readCode(c.flags[SIGNAL], SARUTOBI_POST_COSTS[mode].size);
  if (!code) return;
  const copied = c.flags[REPLY] === true;
  return { mode, code, copied, target: copied ? SARUTOBI_POST_REPLY : SARUTOBI_POST_LENS };
}

export function startSarutobiPostTrial(c: Campaign, mode: SarutobiPostMode, random: () => number) {
  const cost = SARUTOBI_POST_COSTS[mode];
  if (!near(c, SARUTOBI_POST_BOOK) || !trainingOpen(c) || sarutobiPostTrial(c)
    || (mode === 'brasa' && !sarutobiPostAdvanced(c)) || c.chakra < cost.chakra || c.stamina < cost.stamina) return false;
  const code = Array.from({ length: cost.size }, () => PULSES[Math.floor(random() * PULSES.length)]);
  c.flags[DAY] = c.day;
  c.flags[MODE] = mode;
  c.flags[SIGNAL] = code.join(',');
  delete c.flags[REPLY];
  return true;
}

export function stopSarutobiPostTrial(c: Campaign) {
  if (c.flags[DAY] === undefined) return false;
  delete c.flags[DAY];
  delete c.flags[MODE];
  delete c.flags[SIGNAL];
  delete c.flags[REPLY];
  return true;
}

export function copySarutobiPostSignal(c: Campaign, response: readonly SignalPulse[]) {
  const trial = sarutobiPostTrial(c);
  if (!trial || trial.copied || !near(c, SARUTOBI_POST_LENS)
    || response.length !== trial.code.length || trial.code.some((part, i) => response[i] !== part)) return false;
  c.flags[REPLY] = true;
  return true;
}

export function finishSarutobiPostTrial(c: Campaign) {
  const trial = sarutobiPostTrial(c);
  if (!trial?.copied || !near(c, SARUTOBI_POST_REPLY)) return;
  const cost = SARUTOBI_POST_COSTS[trial.mode];
  if (c.chakra < cost.chakra || c.stamina < cost.stamina) return;
  c.chakra -= cost.chakra;
  c.stamina -= cost.stamina;
  train(c, 'Percepção', .7);
  const mastery = trial.mode === 'brasa' ? practice(c, SARUTOBI_EMBERS, 10) : 0;
  c.flags[DONE] = c.day;
  stopSarutobiPostTrial(c);
  addLog(c, 'Repetiu o código da ronda e confirmou o sinal no Posto Sarutobi.');
  return { mastery, nightfall: spendAction(c) };
}
