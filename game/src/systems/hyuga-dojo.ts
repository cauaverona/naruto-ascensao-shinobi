import { HYUGA_DOJO_DOOR } from '../data/hyuga-dojo';
import { HYUGA_KAITEN, HYUGA_PALMS } from '../data/hyuga-patrol';
import { JUTSUS } from '../data/jutsus';
import type { Stat } from '../data/stats';
import { addLog, type Campaign } from '../state/campaign';
import { woodsPatrolClosed } from './konoha-forest';
import { learn, practice, train } from './progression';
import { bond } from './relations';

export const HYUGA_DOJO_COST = { chakra: 6, stamina: 4 };
export const HYUGA_DOJO_PASS = 0.75;
export const KAITEN_TRAIN_COST = { chakra: 8, stamina: 5 };
export const KAITEN_TRAIN_PASS = 0.75;
const PRACTICE_DAY = 'dojo-hyuga-dia-pratica';
const TECHNIQUES = ['juken-inicial', HYUGA_PALMS, HYUGA_KAITEN] as const;

export function hyugaDojoOpen(c: Campaign) {
  return c.era === 'classico' && c.rank !== 'Estudante da Academia' && !woodsPatrolClosed(c);
}

export function canEnterHyugaDojo(c: Campaign) {
  return c.map === 'rua' && hyugaDojoOpen(c)
    && Math.hypot(c.x - HYUGA_DOJO_DOOR.x, c.y - HYUGA_DOJO_DOOR.y) < HYUGA_DOJO_DOOR.r;
}

export function hyugaDojoPracticeOptions(c: Campaign) {
  return c.profile.clan === 'Hyūga' ? TECHNIQUES.filter(id => Object.hasOwn(c.jutsus, id)) : [];
}

export function dojoPracticeUsed(c: Campaign) {
  return c.flags[PRACTICE_DAY] === c.day;
}

export function kaitenLesson(c: Campaign) {
  if (c.profile.clan !== 'Hyūga' || c.era !== 'classico' || !Object.hasOwn(c.jutsus, HYUGA_PALMS)
    || Object.hasOwn(c.jutsus, HYUGA_KAITEN)) return;
  const technique = JUTSUS[HYUGA_KAITEN];
  const missing = Object.entries(technique.requirements)
    .filter(([stat, minimum]) => c.stats[stat as Stat] < minimum)
    .map(([stat, minimum]) => `${stat} ${c.stats[stat as Stat]}/${minimum}`);
  const palms = Math.floor(c.jutsus[HYUGA_PALMS]);
  const juken = Math.floor(c.jutsus['juken-inicial'] ?? 0);
  if (juken < 60) missing.push(`Palma do Jūken ${juken}/60%`);
  if (palms < 45) missing.push(`Duas Palmas ${palms}/45%`);
  return { technique, missing };
}

export function learnKaitenAtDojo(c: Campaign, score: number) {
  const lesson = kaitenLesson(c);
  if (c.map !== 'dojo-hyuga' || c.period !== 0 || !hyugaDojoOpen(c) || dojoPracticeUsed(c) || !lesson || lesson.missing.length
    || c.chakra < KAITEN_TRAIN_COST.chakra || c.stamina < KAITEN_TRAIN_COST.stamina
    || !Number.isFinite(score) || score < 0 || score > 1) return;
  c.chakra -= KAITEN_TRAIN_COST.chakra;
  c.stamina -= KAITEN_TRAIN_COST.stamina;
  const passed = score >= KAITEN_TRAIN_PASS;
  if (passed) {
    c.flags[PRACTICE_DAY] = c.day;
    learn(c, HYUGA_KAITEN, 35);
    bond(c, 'neji', { respeito: 3, confianca: 2 }, 'Controlou a rotação de chakra no tatami.');
    addLog(c, 'Aprendeu Oito Trigramas: Kaiten no dojô Hyūga.');
  }
  return { passed };
}

export function completeDojoPractice(c: Campaign, id: string, score: number) {
  if (c.map !== 'dojo-hyuga' || c.period !== 0 || !hyugaDojoOpen(c) || dojoPracticeUsed(c)
    || !hyugaDojoPracticeOptions(c).some(technique => technique === id)
    || c.chakra < HYUGA_DOJO_COST.chakra || c.stamina < HYUGA_DOJO_COST.stamina
    || !Number.isFinite(score) || score < 0 || score > 1) return;
  c.chakra -= HYUGA_DOJO_COST.chakra;
  c.stamina -= HYUGA_DOJO_COST.stamina;
  if (score < HYUGA_DOJO_PASS) return { passed: false, mastery: 0 };
  c.flags[PRACTICE_DAY] = c.day;
  const mastery = practice(c, id, 8 + score * 6);
  train(c, 'Taijutsu', 0.45);
  train(c, 'Percepção', 0.35);
  bond(c, 'neji', { respeito: 2 }, 'Praticou a sequência de precisão no tatami Hyūga.');
  addLog(c, 'Concluiu a sequência de precisão no dojô Hyūga.');
  return { passed: true, mastery };
}
