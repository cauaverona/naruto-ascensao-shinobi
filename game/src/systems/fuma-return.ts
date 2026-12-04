import type { MapId } from '../data/characters';
import { FUMA_RETURN } from '../data/clan-techniques';
import { FUMA_STATIONS, type FumaStation } from '../data/fuma-return';
import { JUTSUS } from '../data/jutsus';
import { addLog, type Campaign } from '../state/campaign';
import { geninStage } from './genin';
import { woodsPatrolClosed } from './konoha-forest';
import { advanceLocalMission, canAdvanceLocalMission, localMissionState } from './local-missions';
import { practice } from './progression';
import { bond } from './relations';
import { woodsSearch } from './woods-search';

const DROP_KEY = 'fuma-shuriken-no-chao';
export const FUMA_COST = { stamina: JUTSUS[FUMA_RETURN].staminaCost, ammo: JUTSUS[FUMA_RETURN].shurikenCost ?? 1 };
export const FUMA_FIELD_REWARD = { xp: 75, ryo: 55 };

export const FUMA_FIELD = {
  key: 'missao-fuma-a-curva-de-volta',
  title: 'A curva de volta',
  offerMap: 'campo',
  steps: [
    { id: 'clareira', label: 'Acerte o anel da clareira e receba a shuriken na faixa de retorno.', map: 'bosque' },
    { id: 'margem', label: 'Vá ao anel da margem leste e confira o outro arco de retorno.', map: 'bosque' },
    { id: 'relato', label: 'Conte a Tenten como recuperou a shuriken nos dois anéis. Procure sua mentora à tarde.', map: 'campo' },
  ],
  eligible: (c: Campaign) => c.era === 'classico' && c.profile.clan === 'Fūma'
    && Object.hasOwn(c.jutsus, FUMA_RETURN) && geninStage(c) === 'concluida',
  suspended: (c: Campaign) => woodsPatrolClosed(c) || woodsSearch(c) === 'escolta',
  reward: { ryo: FUMA_FIELD_REWARD.ryo, items: {} },
} as const;

const FUMA_HANDOFF_IN_WOODS = {
  ...FUMA_FIELD, offerMap: 'bosque',
  steps: [FUMA_FIELD.steps[0], FUMA_FIELD.steps[1], { ...FUMA_FIELD.steps[2], map: 'bosque' }],
} as const;

function handoff(c: Campaign) { return c.map === 'bosque' ? FUMA_HANDOFF_IN_WOODS : FUMA_FIELD; }

export function fumaFieldStage(c: Campaign) {
  if (FUMA_FIELD.eligible(c)) return localMissionState(c, FUMA_FIELD);
}

export function offerFumaField(c: Campaign) {
  return c.period === 1 && canAdvanceLocalMission(c, handoff(c), undefined);
}

export function startFumaField(c: Campaign) {
  return offerFumaField(c) && advanceLocalMission(c, handoff(c), undefined);
}

function near(c: Campaign, { x, y, r }: { x: number; y: number; r: number }) {
  return Math.hypot(c.x - x, c.y - y) < r;
}

function currentStation(c: Campaign) {
  return FUMA_STATIONS.find(station => station.stage === fumaFieldStage(c));
}

export function fumaFieldSpots(c: Campaign, map: MapId) {
  if (map !== 'bosque' || FUMA_FIELD.suspended(c)) return [];
  const station = currentStation(c);
  if (!station) return [];
  return c.flags[DROP_KEY] === station.id ? [station.landing] : [station];
}

export function launchFumaThrow(c: Campaign, station: FumaStation) {
  const stock = c.inventory.shuriken ?? 0;
  if (c.flags[DROP_KEY] || stock < FUMA_COST.ammo || c.stamina < FUMA_COST.stamina || !near(c, station)
    || !canAdvanceLocalMission(c, FUMA_FIELD, station.stage)) return false;
  c.inventory.shuriken = stock - FUMA_COST.ammo;
  c.stamina -= FUMA_COST.stamina;
  c.flags[DROP_KEY] = station.id;
  return true;
}

function restoreShuriken(c: Campaign) {
  c.inventory.shuriken = (c.inventory.shuriken ?? 0) + FUMA_COST.ammo;
  delete c.flags[DROP_KEY];
}

export function catchFumaThrow(c: Campaign, station: FumaStation) {
  if (c.flags[DROP_KEY] !== station.id || !near(c, station) || !advanceLocalMission(c, FUMA_FIELD, station.stage)) return false;
  restoreShuriken(c);
  addLog(c, `Acertou o ${station.label.toLocaleLowerCase('pt-BR')} e recebeu a shuriken de volta.`);
  return true;
}

export function recoverFumaThrow(c: Campaign, id: string) {
  const station = currentStation(c);
  if (!station || c.flags[DROP_KEY] !== station.id || station.landing.id !== id || !near(c, station.landing)
    || !canAdvanceLocalMission(c, FUMA_FIELD, station.stage)) return false;
  restoreShuriken(c);
  return true;
}

export function finishFumaField(c: Campaign) {
  if (c.period !== 1 || !advanceLocalMission(c, handoff(c), 'relato')) return;
  c.xp += FUMA_FIELD_REWARD.xp;
  bond(c, 'tenten', { respeito: 4, confianca: 3 }, 'Confirmou a volta da arma nos dois anéis da floresta.');
  return { mastery: practice(c, FUMA_RETURN, 12) };
}

export function fumaFieldLabel(c: Campaign) {
  const stage = fumaFieldStage(c);
  if (!stage) return;
  if (stage === 'concluida') return 'Concluída · Os dois arcos foram registrados por Tenten';
  if (FUMA_FIELD.suspended(c)) return 'Aguarde a reabertura da trilha';
  const station = currentStation(c);
  if (station && c.flags[DROP_KEY] === station.id) return `Recupere a arma antes de repetir · ${station.landing.label}`;
  return FUMA_FIELD.steps.find(step => step.id === stage)?.label;
}
