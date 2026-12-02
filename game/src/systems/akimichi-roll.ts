import { AKIMICHI_EXPANSION, AKIMICHI_ROLL } from '../data/clan-techniques';
import { JUTSUS } from '../data/jutsus';
import type { Stat } from '../data/stats';
import { addLog, type Campaign } from '../state/campaign';
import { learn } from './progression';
import { bond } from './relations';
import { spendAction } from './world';

export const AKIMICHI_DRILL_COST = { chakra: 4, stamina: 8 };
export const AKIMICHI_DRILL_PASS = 0.75;
export const AKIMICHI_DRILL_TITLE = 'Circuito da expansão';

export function akimichiRollLesson(c: Campaign) {
  if (c.profile.clan !== 'Akimichi' || c.era !== 'classico' || c.rank === 'Estudante da Academia'
    || !Object.hasOwn(c.jutsus, AKIMICHI_EXPANSION) || Object.hasOwn(c.jutsus, AKIMICHI_ROLL)) return;
  const technique = JUTSUS[AKIMICHI_ROLL];
  const missing = Object.entries(technique.requirements)
    .filter(([stat, minimum]) => c.stats[stat as Stat] < minimum)
    .map(([stat, minimum]) => `${stat} ${c.stats[stat as Stat]}/${minimum}`);
  const mastery = Math.floor(c.jutsus[AKIMICHI_EXPANSION]);
  if (mastery < 50) missing.push(`Impacto de Expansão ${mastery}/50%`);
  return { technique, missing };
}

export function completeAkimichiRollLesson(c: Campaign, score: number) {
  const lesson = akimichiRollLesson(c);
  if (c.map !== 'campo' || c.period !== 1 || c.actions < 1 || !lesson || lesson.missing.length
    || c.chakra < AKIMICHI_DRILL_COST.chakra || c.stamina < AKIMICHI_DRILL_COST.stamina
    || !Number.isFinite(score) || score < 0 || score > 1) return;
  c.chakra -= AKIMICHI_DRILL_COST.chakra;
  c.stamina -= AKIMICHI_DRILL_COST.stamina;
  const passed = score >= AKIMICHI_DRILL_PASS;
  if (passed) {
    learn(c, AKIMICHI_ROLL, 35);
    bond(c, 'choji', { respeito: 3, confianca: 2 }, 'Conservou o fôlego e completou o circuito de expansão.');
    addLog(c, 'Aprendeu Tanque Humano com Chōji no Campo de Treino.');
  }
  return { passed, nightfall: spendAction(c) };
}
