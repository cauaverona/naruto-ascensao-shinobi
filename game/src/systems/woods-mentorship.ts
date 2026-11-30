import { JUTSUS } from '../data/jutsus';
import type { Spot } from '../render/maps/types';
import { addLog, type Campaign } from '../state/campaign';
import { woodsPatrolClosed } from './konoha-forest';
import { learn, practice } from './progression';
import { spendAction } from './world';
import { woodsSearch } from './woods-search';

const KEY = 'bosque-mentoria';
export const WOODS_MENTORSHIP = 'O Mestre da Floresta';
export const WOODS_MENTOR = { id: KEY, x: 613, y: 207, r: 23, label: 'Iori · Shinobi da patrulha' } satisfies Spot;
export const WOODS_OBSERVATION_PASS = 0.75;
export const WOODS_SUBSTITUTION_PASS = 0.6;
export const WOODS_SUBSTITUTION = JUTSUS.kawarimi;
export const WOODS_MENTORSHIP_XP = 45;

export function woodsMentorship(c: Campaign) {
  const step = c.flags[KEY];
  if (step === 'observacao' || step === 'substituicao' || step === 'concluida') return step;
}

export function woodsMentorshipUnlocked(c: Campaign) {
  return woodsSearch(c) === 'concluida' && !woodsPatrolClosed(c);
}

export function woodsMentorPresent(c: Campaign) {
  return c.map === 'bosque' && c.period === 1 && woodsMentorshipUnlocked(c);
}

function atMentor(c: Campaign) {
  return woodsMentorPresent(c) && Math.hypot(c.x - WOODS_MENTOR.x, c.y - WOODS_MENTOR.y) < WOODS_MENTOR.r;
}

export function startWoodsMentorship(c: Campaign) {
  if (!atMentor(c) || woodsMentorship(c)) return false;
  c.flags[KEY] = 'observacao';
  addLog(c, 'Iori ofereceu um treino depois da ronda na floresta.');
  return true;
}

export function passWoodsObservation(c: Campaign, score: number) {
  if (!atMentor(c) || woodsMentorship(c) !== 'observacao' || !Number.isFinite(score)
    || score < WOODS_OBSERVATION_PASS || score > 1) return false;
  c.flags[KEY] = 'substituicao';
  return true;
}

export function attemptWoodsSubstitution(c: Campaign, score: number) {
  const { id, chakraCost } = WOODS_SUBSTITUTION;
  if (!atMentor(c) || woodsMentorship(c) !== 'substituicao' || c.actions < 1 || c.chakra < chakraCost
    || !Number.isFinite(score) || score < 0 || score > 1) return;
  c.chakra -= chakraCost;
  const nightfall = spendAction(c);
  if (score < WOODS_SUBSTITUTION_PASS) return { nightfall, passed: false } as const;

  const before = c.jutsus[id];
  if (before === undefined) learn(c, id, 30);
  else practice(c, id, 24);
  c.flags[KEY] = 'concluida';
  c.xp += WOODS_MENTORSHIP_XP;
  addLog(c, 'Concluiu o treino de campo com Iori.');
  return { nightfall, passed: true, learned: before === undefined, mastery: c.jutsus[id] } as const;
}

export function woodsMentorshipLabel(c: Campaign) {
  const step = woodsMentorship(c);
  if (!step) return;
  if (step === 'concluida') return 'Concluída · Treino de campo de Iori';
  if (woodsPatrolClosed(c)) return 'Aguarde a patrulha reabrir a Floresta de Konoha';
  const lesson = step === 'observacao' ? 'Leitura de rastros' : 'Exercício de substituição';
  return `${lesson} · Encontre Iori novamente à tarde`;
}
