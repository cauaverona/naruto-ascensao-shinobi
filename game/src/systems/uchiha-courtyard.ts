import { UCHIHA_COURT_DESK, UCHIHA_COURT_MAP, UCHIHA_LANTERNS, type UchihaLantern } from '../data/uchiha-courtyard';
import { UCHIHA_WATCHFIRE } from '../data/uchiha-legacy';
import { addLog, type Campaign } from '../state/campaign';
import { geninStage } from './genin';
import { woodsPatrolClosed } from './konoha-forest';
import { practice, train } from './progression';
import { uchihaRecordPlacement } from './uchiha-legacy';
import { spendAction } from './world';

export const UCHIHA_LANTERN_TITLE = 'Ronda das três lanternas';
export const UCHIHA_LANTERN_COST = 6;
const VISITED = 'patio-uchiha-visitado';
const DAY = 'patio-uchiha-dia-ronda';
const DONE = 'patio-uchiha-dia-concluido';
const COUNT = 'patio-uchiha-lanternas';

export const uchihaCourtyardKnown = (c: Campaign) => c.flags[VISITED] === true;
export const uchihaLanternDone = (c: Campaign) => c.flags[DONE] === c.day;
export const uchihaCourtyardOpen = (c: Campaign) =>
  c.era === 'classico' && geninStage(c) === 'concluida' && !woodsPatrolClosed(c);

export function visitUchihaCourtyard(c: Campaign) {
  if (c.map !== UCHIHA_COURT_MAP || uchihaCourtyardKnown(c)) return false;
  c.flags[VISITED] = true;
  return true;
}

export function uchihaCourtyardRecord(c: Campaign) {
  if (!uchihaCourtyardOpen(c)) return;
  return uchihaRecordPlacement(c);
}

function near(c: Campaign, spot: { x: number; y: number; r: number }) {
  return c.map === UCHIHA_COURT_MAP && Math.hypot(c.x - spot.x, c.y - spot.y) < spot.r;
}

function practiceOpen(c: Campaign) {
  return !!uchihaCourtyardRecord(c) && Object.hasOwn(c.jutsus, UCHIHA_WATCHFIRE)
    && c.period === 1 && c.actions > 0 && !uchihaLanternDone(c);
}

export function uchihaLanternOrder(c: Campaign) {
  const start = (c.day + (c.seed >>> 0) % UCHIHA_LANTERNS.length) % UCHIHA_LANTERNS.length;
  return [...UCHIHA_LANTERNS.slice(start), ...UCHIHA_LANTERNS.slice(0, start)];
}

export function uchihaLanternTrial(c: Campaign) {
  if (c.map !== UCHIHA_COURT_MAP || c.flags[DAY] !== c.day || !practiceOpen(c)) return;
  const count = c.flags[COUNT];
  if (typeof count !== 'number' || !Number.isInteger(count) || count < 0 || count > UCHIHA_LANTERNS.length) return;
  const order = uchihaLanternOrder(c);
  return { count, order, lit: order.slice(0, count) };
}

export function startUchihaLanternTrial(c: Campaign) {
  if (!near(c, UCHIHA_COURT_DESK) || !practiceOpen(c) || uchihaLanternTrial(c) || c.chakra < UCHIHA_LANTERN_COST) return false;
  c.flags[DAY] = c.day;
  c.flags[COUNT] = 0;
  return true;
}

export function stopUchihaLanternTrial(c: Campaign) {
  if (c.flags[DAY] === undefined) return false;
  delete c.flags[DAY];
  delete c.flags[COUNT];
  return true;
}

export function lightUchihaLantern(c: Campaign, lantern: UchihaLantern) {
  const trial = uchihaLanternTrial(c);
  if (!trial || !near(c, lantern) || trial.count === trial.order.length || trial.lit.includes(lantern)) return;
  const right = trial.order[trial.count].id === lantern.id;
  c.flags[COUNT] = right ? trial.count + 1 : 0;
  return { right };
}

export function finishUchihaLanternTrial(c: Campaign) {
  const trial = uchihaLanternTrial(c);
  if (!trial || trial.count !== trial.order.length || !near(c, UCHIHA_COURT_DESK) || c.chakra < UCHIHA_LANTERN_COST) return;
  c.chakra -= UCHIHA_LANTERN_COST;
  train(c, 'Controle de chakra', .55);
  const mastery = practice(c, UCHIHA_WATCHFIRE, 10);
  c.flags[DONE] = c.day;
  stopUchihaLanternTrial(c);
  addLog(c, 'Acendeu as três lanternas na ordem da ronda do Pátio do Leque.');
  return { mastery, nightfall: spendAction(c) };
}
