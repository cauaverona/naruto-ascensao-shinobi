import { SENJU_BREATH, senjuBreathRecovery } from '../data/clan-techniques';
import { HOSPITAL_DESK } from '../data/hospital';
import { SENJU_ANNEX_MAP, SENJU_ANNEX_PACK, SENJU_ANNEX_REGISTER, SENJU_ANNEX_REQUESTS, SENJU_ANNEX_SHELVES, type SenjuPackage, type SenjuRequest, type SenjuStock } from '../data/senju-annex';
import { maxVitals } from '../data/stats';
import { addLog, type Campaign } from '../state/campaign';
import { geninStage } from './genin';
import { hospital } from './hospital';
import { WOODS_COMPRESS } from './konoha-forest';
import { practice, train } from './progression';
import { SENJU_BREATH_COST, senjuDeliveryStage } from './senju-delivery';
import { spendAction } from './world';

export const SENJU_ANNEX_TITLE = 'Reposição da enfermaria';
const VISITED = 'anexo-senju-visitado';
const DAY = 'anexo-senju-dia-pedido';
const DONE = 'anexo-senju-dia-concluido';
const REQUEST = 'anexo-senju-pedido';
const STEP = 'anexo-senju-etapa';
const BREATH = 'anexo-senju-dia-folego';

export const senjuAnnexKnown = (c: Campaign) => c.flags[VISITED] === true;
export const senjuAnnexDone = (c: Campaign) => c.flags[DONE] === c.day;
export const senjuAnnexReserve = (c: Campaign) => senjuDeliveryStage(c) === 'concluida';
export const senjuAnnexDaily = (c: Campaign): 'leitos' | 'plantao' => (c.day + (c.seed >>> 0) % 2) % 2 ? 'plantao' : 'leitos';
export const senjuAnnexOpen = (c: Campaign) => c.era === 'classico' && geninStage(c) === 'concluida' && hospital(c).state === 'aberto';

function near(c: Campaign, map: 'hospital' | typeof SENJU_ANNEX_MAP, spot: { x: number; y: number; r: number }) {
  return c.map === map && Math.hypot(c.x - spot.x, c.y - spot.y) < spot.r;
}

export function visitSenjuAnnex(c: Campaign) {
  if (c.map !== SENJU_ANNEX_MAP || senjuAnnexKnown(c)) return false;
  c.flags[VISITED] = true;
  return true;
}

function practiceOpen(c: Campaign) {
  return c.period === 1 && c.actions > 0 && senjuAnnexOpen(c) && !senjuAnnexDone(c);
}

export function senjuAnnexTrial(c: Campaign): { request: SenjuRequest; step: 'separar' | 'embalar' | 'entregar' } | undefined {
  if ((c.map !== SENJU_ANNEX_MAP && c.map !== 'hospital') || c.flags[DAY] !== c.day || !practiceOpen(c)) return;
  const request = c.flags[REQUEST], step = c.flags[STEP];
  if ((request === 'leitos' || request === 'plantao' || (request === 'ronda' && senjuAnnexReserve(c)))
    && (step === 'separar' || step === 'embalar' || step === 'entregar')) return { request, step };
}

export function startSenjuAnnexTrial(c: Campaign, request: SenjuRequest) {
  const offered = request === senjuAnnexDaily(c) || (request === 'ronda' && senjuAnnexReserve(c));
  if (!offered || !near(c, SENJU_ANNEX_MAP, SENJU_ANNEX_REGISTER) || !practiceOpen(c) || senjuAnnexTrial(c)) return false;
  c.flags[DAY] = c.day;
  c.flags[REQUEST] = request;
  c.flags[STEP] = 'separar';
  return true;
}

export function stopSenjuAnnexTrial(c: Campaign) {
  if (c.flags[DAY] === undefined) return false;
  delete c.flags[DAY];
  delete c.flags[REQUEST];
  delete c.flags[STEP];
  return true;
}

export function pickSenjuAnnexStock(c: Campaign, stock: SenjuStock) {
  const trial = senjuAnnexTrial(c);
  if (trial?.step !== 'separar' || !near(c, SENJU_ANNEX_MAP, SENJU_ANNEX_SHELVES[stock])) return;
  const matches = SENJU_ANNEX_REQUESTS[trial.request].stock === stock;
  if (matches) c.flags[STEP] = 'embalar';
  return { matches };
}

export function packSenjuAnnex(c: Campaign, container: SenjuPackage) {
  const trial = senjuAnnexTrial(c);
  if (trial?.step !== 'embalar' || !near(c, SENJU_ANNEX_MAP, SENJU_ANNEX_PACK)) return;
  const matches = SENJU_ANNEX_REQUESTS[trial.request].package === container;
  if (matches) c.flags[STEP] = 'entregar';
  return { matches };
}

export function senjuAnnexBreath(c: Campaign) {
  if (!senjuAnnexTrial(c) || !near(c, SENJU_ANNEX_MAP, SENJU_ANNEX_PACK) || !Object.hasOwn(c.jutsus, SENJU_BREATH)
    || c.flags[BREATH] === c.day || c.chakra < SENJU_BREATH_COST) return 0;
  return Math.max(0, Math.min(senjuBreathRecovery(c.jutsus[SENJU_BREATH]), maxVitals(c.stats).stamina - c.stamina));
}

export function breatheInSenjuAnnex(c: Campaign) {
  const recovered = senjuAnnexBreath(c);
  if (!recovered) return 0;
  c.chakra -= SENJU_BREATH_COST;
  c.stamina += recovered;
  c.flags[BREATH] = c.day;
  return recovered;
}

export function senjuAnnexSpeed(c: Campaign) {
  if (c.flags[STEP] !== 'entregar') return 1;
  const trial = senjuAnnexTrial(c);
  return trial ? SENJU_ANNEX_REQUESTS[trial.request].speed : 1;
}

export function finishSenjuAnnexTrial(c: Campaign) {
  const trial = senjuAnnexTrial(c);
  if (trial?.step !== 'entregar' || !near(c, 'hospital', HOSPITAL_DESK)) return;
  const request = SENJU_ANNEX_REQUESTS[trial.request];
  if (c.stamina < request.stamina) return;
  c.stamina -= request.stamina;
  train(c, 'Resistência', request.training);
  const reserve = trial.request === 'ronda';
  if (reserve) {
    practice(c, SENJU_BREATH, request.mastery);
    c.inventory[WOODS_COMPRESS.id] = (c.inventory[WOODS_COMPRESS.id] ?? 0) + 1;
  }
  c.flags[DONE] = c.day;
  stopSenjuAnnexTrial(c);
  addLog(c, `Entregou ${request.title.toLocaleLowerCase('pt-BR')} a Kaede.`);
  return { reserve, nightfall: spendAction(c) };
}
