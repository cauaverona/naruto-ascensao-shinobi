import { HYUGA_FAMILY_NOTES, HYUGA_FLOOR_MARKS } from '../data/hyuga-residence';
import { addLog, type Campaign } from '../state/campaign';
import { hyugaDojoOpen } from './hyuga-dojo';
import { train } from './progression';

export const HYUGA_INVITATION_TRUST = 8;
export const HYUGA_FLOOR_COST = { chakra: 4, stamina: 4 };
export const HYUGA_FLOOR_PASS = .75;
export const HYUGA_FLOOR_TITLE = 'Passos no assoalho';
const TRAINING_DAY = 'residencia-hyuga-dia-treino';
const FAMILY_NOTES_READ = 'residencia-hyuga-caderno-lido';

export function hyugaResidenceAccess(c: Campaign) {
  if (!hyugaDojoOpen(c)) return 'fechado';
  if (c.profile.clan === 'Hyūga') return 'morador';
  const hasInvitation = ['hinata', 'neji'].some(id => c.npcs[id]?.alive && c.npcs[id].bond.confianca >= HYUGA_INVITATION_TRUST);
  return hasInvitation ? 'convidado' : 'visitante';
}

export function hyugaHallOpen(c: Campaign) {
  const access = hyugaResidenceAccess(c);
  return access === 'morador' || access === 'convidado';
}

export function hyugaResidenceSpots(c: Campaign) {
  const access = hyugaResidenceAccess(c);
  if (access === 'morador') return [HYUGA_FLOOR_MARKS, HYUGA_FAMILY_NOTES];
  return access === 'convidado' ? [HYUGA_FLOOR_MARKS] : [];
}

export function hyugaFloorPracticeUsed(c: Campaign) { return c.flags[TRAINING_DAY] === c.day; }

function canReachSpot(c: Campaign, { x, y, r }: { x: number; y: number; r: number }) {
  return c.map === 'dojo-hyuga' && Math.hypot(c.x - x, c.y - y) < r;
}

export function hyugaFloorPractice(c: Campaign) {
  if (!hyugaHallOpen(c) || !canReachSpot(c, HYUGA_FLOOR_MARKS)) return 'trancado';
  if (c.period === 2) return 'noite';
  if (hyugaFloorPracticeUsed(c)) return 'feito';
  if (c.chakra < HYUGA_FLOOR_COST.chakra || c.stamina < HYUGA_FLOOR_COST.stamina) return 'cansado';
  return 'livre';
}

export function completeHyugaFloorPractice(c: Campaign, score: number) {
  if (hyugaFloorPractice(c) !== 'livre' || !Number.isFinite(score) || score < 0 || score > 1) return;
  c.chakra -= HYUGA_FLOOR_COST.chakra;
  c.stamina -= HYUGA_FLOOR_COST.stamina;
  const passed = score >= HYUGA_FLOOR_PASS;
  if (passed) {
    c.flags[TRAINING_DAY] = c.day;
    train(c, 'Percepção', .55);
    train(c, 'Controle de chakra', .45);
    addLog(c, `Completou ${HYUGA_FLOOR_TITLE} na residência Hyūga.`);
  }
  return { passed };
}

export function readHyugaFamilyNotes(c: Campaign) {
  if (hyugaResidenceAccess(c) !== 'morador' || !canReachSpot(c, HYUGA_FAMILY_NOTES)) return false;
  if (!c.flags[FAMILY_NOTES_READ]) {
    c.flags[FAMILY_NOTES_READ] = true;
    addLog(c, 'Leu no caderno Hyūga como o clã prepara a sala de treino para a primeira aula.');
  }
  return true;
}
