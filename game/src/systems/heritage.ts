import { clanByName } from '../data/clans';
import { HYOTON, HYOTON_GUARD, JUTSUS, SHARINGAN_READING } from '../data/jutsus';
import type { Stat } from '../data/stats';
import { addLog, type Campaign } from '../state/campaign';
import { geninStage } from './genin';
import { learn } from './progression';
import { bond } from './relations';
import { extraTrainingLeft, spendAction, spendExtraTraining } from './world';

export const HYOTON_TRIAL_COST = 6;
export const HYOTON_TRIAL_SCORE = 0.6;
export const HYOTON_GUARD_SCORE = 0.7;
export const HYOTON_GUARD_MASTERY = 55;
export const BYAKUGAN_SCAN_COST = 5;
export const BYAKUGAN_LESSON_COST = 6;
export const BYAKUGAN_LESSON_PASS = 0.75;
const BYAKUGAN_MASTERY = 45;
const BYAKUGAN_LESSON = 'byakugan-visao-de-campo';

export function yukiTrial(c: Campaign) {
  const technique = JUTSUS[HYOTON];
  if (clanByName(c.profile.clan).hereditary !== HYOTON) return { state: 'other' } as const;
  if (Object.hasOwn(c.jutsus, HYOTON)) return { state: 'known' } as const;
  if (c.era !== 'classico' || geninStage(c) !== 'concluida') return { state: 'story' } as const;
  const missing = Object.entries(technique.requirements)
    .filter(([stat, minimum]) => c.stats[stat as Stat] < minimum)
    .map(([stat, minimum]) => `${stat} ${c.stats[stat as Stat]}/${minimum}`);
  return missing.length ? { state: 'stats', missing } as const : { state: 'ready' } as const;
}

export function awakenHyoton(c: Campaign, score: number): boolean {
  if (yukiTrial(c).state !== 'ready' || !Number.isFinite(score) || score < HYOTON_TRIAL_SCORE || score > 1) return false;
  learn(c, HYOTON, Math.round(25 + score * 10));
  addLog(c, 'Aprendeu Hyōton: Estilhaços de Gelo com o caderno da família Yuki.');
  return true;
}

export function yukiGuardTrial(c: Campaign) {
  if (c.era !== 'classico' || geninStage(c) !== 'concluida'
    || clanByName(c.profile.clan).hereditary !== HYOTON || !Object.hasOwn(c.jutsus, HYOTON)
    || Object.hasOwn(c.jutsus, HYOTON_GUARD)) return;
  const technique = JUTSUS[HYOTON_GUARD];
  const missing = [
    ...(c.jutsus[HYOTON] < HYOTON_GUARD_MASTERY ? [`domínio de Estilhaços de Gelo ${Math.floor(c.jutsus[HYOTON])}/${HYOTON_GUARD_MASTERY}%`] : []),
    ...(c.stats['Controle de chakra'] < technique.requirements['Controle de chakra']!
      ? [`Controle de chakra ${c.stats['Controle de chakra']}/${technique.requirements['Controle de chakra']}`] : []),
  ];
  return { technique, missing };
}

export function attemptYukiGuard(c: Campaign, score: number) {
  const trial = yukiGuardTrial(c);
  const slots = c.period === 1 ? c.actions : extraTrainingLeft(c);
  if (c.map !== 'campo' || slots < 1 || !trial || trial.missing.length
    || !Number.isFinite(score) || score < 0 || score > 1 || c.chakra < trial.technique.chakraCost) return;
  c.chakra -= trial.technique.chakraCost;
  const learned = score >= HYOTON_GUARD_SCORE;
  if (learned) {
    learn(c, trial.technique.id, 35);
    addLog(c, 'O caderno da família Yuki ensinou a manter o gelo firme sob impacto.');
  }
  if (c.period === 2) {
    spendExtraTraining(c);
    return { learned, nightfall: false };
  }
  return { learned, nightfall: spendAction(c) };
}

export function ocularTrial(c: Campaign) {
  const lineage = clanByName(c.profile.clan).hereditary;
  if (lineage !== 'sharingan' && lineage !== 'byakugan') return;
  const technique = JUTSUS[lineage === 'sharingan' ? SHARINGAN_READING : 'juken-inicial'];
  if (Object.hasOwn(c.jutsus, technique.id)) return;
  const chapter = Number(c.flags['classico-capitulo'] ?? 0);
  const story = c.era !== 'classico' || chapter < (lineage === 'sharingan' ? 11 : 8);
  const missing = Object.entries(technique.requirements)
    .filter(([stat, minimum]) => c.stats[stat as Stat] < minimum)
    .map(([stat, minimum]) => `${stat} ${c.stats[stat as Stat]}/${minimum}`);
  return { technique, story, missing };
}

export function awakenOcular(c: Campaign, score: number) {
  const trial = ocularTrial(c);
  if (!trial || trial.story || trial.missing.length || !Number.isFinite(score) || score < 0.6 || score > 1) return false;
  learn(c, trial.technique.id, 30);
  addLog(c, `Despertou ${trial.technique.name} na Pedra de meditação.`);
  return true;
}

function knowsJuken(c: Campaign) {
  return c.era === 'classico' && c.profile.clan === 'Hyūga' && Object.hasOwn(c.jutsus, 'juken-inicial');
}

export function knowsByakuganScan(c: Campaign) {
  return knowsJuken(c) && c.flags[BYAKUGAN_LESSON] === true;
}

export function byakuganLesson(c: Campaign) {
  if (!knowsJuken(c) || knowsByakuganScan(c)) return;
  const mastery = Math.floor(c.jutsus['juken-inicial']);
  return { mastery, minimum: BYAKUGAN_MASTERY, ready: mastery >= BYAKUGAN_MASTERY };
}

export function completeByakuganLesson(c: Campaign, score: number) {
  if (c.map !== 'campo' || c.period !== 1 || c.actions <= 0 || !byakuganLesson(c)?.ready
    || c.chakra < BYAKUGAN_LESSON_COST || !Number.isFinite(score) || score < 0 || score > 1) return;
  c.chakra -= BYAKUGAN_LESSON_COST;
  const passed = score >= BYAKUGAN_LESSON_PASS;
  if (passed) {
    c.flags[BYAKUGAN_LESSON] = true;
    bond(c, 'neji', { respeito: 3, confianca: 2 }, 'Reconheceu o fluxo de chakra sob cobertura.');
    addLog(c, 'Neji ensinou a usar o Byakugan para ler chakra no terreno.');
  }
  return { passed, nightfall: spendAction(c) };
}
