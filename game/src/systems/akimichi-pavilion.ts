import {
  AKIMICHI_CARGO_POSTS, AKIMICHI_LOADS, AKIMICHI_PATIO_ENTRY, AKIMICHI_PATIO_MAP, AKIMICHI_PAVILION, type AkimichiLoad,
} from '../data/akimichi-pavilion';
import { addLog, type Campaign } from '../state/campaign';
import { geninStage } from './genin';
import { woodsPatrolClosed } from './konoha-forest';
import { npcAgenda } from './npc-agenda';
import { train } from './progression';
import { bond } from './relations';
import { spendAction } from './world';

export const AKIMICHI_PAVILION_TRUST = 8;
export const AKIMICHI_CARGO_TITLE = 'Circuito de carga';
const VISITED = 'pavilhao-akimichi-visitado';
const COURSE_DAY = 'pavilhao-akimichi-dia';
const LOAD_DAY = 'pavilhao-akimichi-dia-carga';
const LOAD = 'pavilhao-akimichi-carga';
const STEP = 'pavilhao-akimichi-carga-etapa';

export function akimichiPavilionKnown(c: Campaign) { return c.flags[VISITED] === true; }
export function akimichiPavilionOpen(c: Campaign) {
  return c.era === 'classico' && geninStage(c) === 'concluida' && !woodsPatrolClosed(c);
}

export function akimichiPavilionInvitation(c: Campaign) {
  return c.profile.clan === 'Akimichi' || (c.npcs.choji?.alive && c.npcs.choji.bond.confianca >= AKIMICHI_PAVILION_TRUST);
}

export function akimichiPavilionDone(c: Campaign) { return c.flags[COURSE_DAY] === c.day; }

function near(c: Campaign, { x, y, r }: { x: number; y: number; r: number }) {
  return c.map === AKIMICHI_PATIO_MAP && Math.hypot(c.x - x, c.y - y) < r;
}

export function visitAkimichiPavilion(c: Campaign) {
  if (!near(c, AKIMICHI_PAVILION) || akimichiPavilionKnown(c)) return false;
  c.flags[VISITED] = true;
  return true;
}

function courseOpen(c: Campaign) {
  return akimichiPavilionOpen(c) && c.period === 1 && c.actions > 0 && !akimichiPavilionDone(c);
}

function savedCargo(c: Campaign): { load: AkimichiLoad; step: keyof typeof AKIMICHI_CARGO_POSTS | 'volta' } | undefined {
  if (c.flags[LOAD_DAY] !== c.day || !courseOpen(c)) return;
  const load = c.flags[LOAD], step = c.flags[STEP];
  if ((load === 'leve' || load === 'reforcado') && (step === 'ida' || step === 'contorno' || step === 'volta')) {
    return { load, step };
  }
}

export function akimichiCargo(c: Campaign) {
  if (c.map !== AKIMICHI_PATIO_MAP) return;
  const run = savedCargo(c);
  if (run) return { ...run, target: run.step === 'volta' ? AKIMICHI_PAVILION : AKIMICHI_CARGO_POSTS[run.step] };
}

export function relocateAkimichiCargo(c: Campaign) {
  // A v0.5.77 tinha o mesmo circuito no Campo de Treino.
  if (c.map === 'campo' && savedCargo(c)) Object.assign(c, AKIMICHI_PATIO_ENTRY, { map: AKIMICHI_PATIO_MAP });
}

export function akimichiCargoSpeed(c: Campaign) {
  // Evita consultar o restante da campanha no movimento fora do circuito.
  if (c.flags[LOAD] === undefined) return 1;
  const run = akimichiCargo(c);
  return run ? AKIMICHI_LOADS[run.load].speed : 1;
}

export function akimichiCargoMayStart(c: Campaign) {
  return near(c, AKIMICHI_PAVILION) && courseOpen(c) && !akimichiCargo(c)
    && akimichiPavilionInvitation(c) && npcAgenda(c).some(({ id, map }) => id === 'choji' && map === AKIMICHI_PATIO_MAP);
}

export function startAkimichiCargo(c: Campaign, load: AkimichiLoad) {
  const setup = AKIMICHI_LOADS[load];
  if (!akimichiCargoMayStart(c) || c.stamina < setup.stamina || c.stats.Força < setup.strength) return false;
  c.flags[LOAD] = load;
  c.flags[STEP] = 'ida';
  c.flags[LOAD_DAY] = c.day;
  c.flags[VISITED] = true;
  return true;
}

export function stopAkimichiCargo(c: Campaign) {
  if (c.flags[LOAD] === undefined) return false;
  delete c.flags[LOAD];
  delete c.flags[STEP];
  delete c.flags[LOAD_DAY];
  return true;
}

export function advanceAkimichiCargo(c: Campaign, id: string) {
  const run = akimichiCargo(c);
  if (!run || run.step === 'volta' || id !== run.target.id || !near(c, run.target)) return false;
  c.flags[STEP] = run.step === 'ida' ? 'contorno' : 'volta';
  return true;
}

export function finishAkimichiCargo(c: Campaign) {
  const run = akimichiCargo(c);
  if (!run || run.step !== 'volta' || !near(c, AKIMICHI_PAVILION)) return;
  const setup = AKIMICHI_LOADS[run.load];
  if (c.stamina < setup.stamina) return;
  c.stamina -= setup.stamina;
  train(c, 'Resistência', setup.staminaXp);
  if (setup.strengthXp) train(c, 'Força', setup.strengthXp);
  c.flags[COURSE_DAY] = c.day;
  stopAkimichiCargo(c);
  bond(c, 'choji', { confianca: 2, respeito: 1 }, 'Levou o fardo pelas balizas do pavilhão.');
  addLog(c, `Concluiu o circuito de carga com ${setup.label.toLocaleLowerCase('pt-BR')}.`);
  return { load: run.load, nightfall: spendAction(c) };
}
