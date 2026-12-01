import type { Battle } from '../combat/engine';
import { COPYING_ALLOWED, JUTSUS, SHARINGAN_FOCUS, SHARINGAN_READING } from '../data/jutsus';
import type { Stat } from '../data/stats';
import { addLog, type Campaign } from '../state/campaign';
import { learn, practice } from './progression';
import { extraTrainingLeft, spendAction, spendExtraTraining } from './world';

const FIRST_HIT = 'sharingan-leitura-confirmada';
const THIRD_TOMOE = 'sharingan-terceiro-tomoe';
const PATTERN_PREFIX = 'sharingan-padrao:';
const COPY_PREFIX = 'sharingan-observou:';
const PATTERNS_REQUIRED = 2;
export const SHARINGAN_TRIAL_CH = 7;
export const SHARINGAN_TRIAL_PASS = 0.75;
export const COPY_TRIAL_PASS = 0.7;

export function sharinganStage(c: Campaign): 0 | 1 | 2 | 3 {
  if (c.era !== 'classico' || c.profile.clan !== 'Uchiha' || !Object.hasOwn(c.jutsus, SHARINGAN_READING)) return 0;
  if (!Object.hasOwn(c.jutsus, SHARINGAN_FOCUS)) return 1;
  return c.flags[THIRD_TOMOE] === true ? 3 : 2;
}

export function sharinganBattle(c: Campaign, battle: Battle, fieldMission: boolean) {
  const stage = sharinganStage(c);
  if (!stage || !battle.over || battle.over.reason === 'yield') return;
  const [player, rival] = battle.fighters;
  if (player.readingLanded && !c.flags[FIRST_HIT]) {
    c.flags[FIRST_HIT] = true;
    addLog(c, 'O Sharingan distinguiu uma abertura durante um duelo.');
  }
  if (stage >= 2 && player.sawAttack) c.flags[PATTERN_PREFIX + rival.id] = true;
  if (stage === 3) for (const id of player.observedTechniques) {
    if (!COPYING_ALLOWED.has(id) || c.flags[COPY_PREFIX + id] || Object.hasOwn(c.jutsus, id)) continue;
    c.flags[COPY_PREFIX + id] = true;
    addLog(c, `O Sharingan registrou os selos de ${JUTSUS[id].name}.`);
  }
  if (fieldMission) {
    if (player.readingLanded) practice(c, SHARINGAN_READING, 4);
    if (player.sawAttack) practice(c, SHARINGAN_FOCUS, 4);
  }
}

export function sharinganTrial(c: Campaign) {
  const stage = sharinganStage(c);
  if (stage !== 1 && stage !== 2) return;
  const notes: string[] = [];
  if (stage === 1) {
    if (!c.flags[FIRST_HIT]) notes.push('Acerte a Leitura de abertura em um duelo concluído.');
    if (c.jutsus[SHARINGAN_READING] < 45) notes.push('Eleve a Leitura de abertura a 45% de domínio.');
  } else {
    const patterns = Object.keys(c.flags).filter(key => key.startsWith(PATTERN_PREFIX) && c.flags[key] === true).length;
    if (patterns < PATTERNS_REQUIRED) notes.push(`Observe ataques com o Sharingan ativo em duelos contra rivais diferentes (${patterns}/${PATTERNS_REQUIRED}).`);
    if (c.jutsus[SHARINGAN_FOCUS] < 50) notes.push('Eleve a Leitura de Padrões a 50% de domínio.');
    if (Number(c.flags['classico-capitulo'] ?? 0) < 14 && !c.flags['classico-final']) notes.push('Avance na campanha antes de rever o que aprendeu.');
  }
  return { next: stage === 1 ? 2 : 3, notes } as const;
}

function canStudy(c: Campaign, chakra: number, score: number) {
  return c.map === 'campo' && c.chakra >= chakra && Number.isFinite(score) && score >= 0 && score <= 1
    && (c.period === 1 ? c.actions > 0 : extraTrainingLeft(c) > 0);
}

function finishStudy(c: Campaign, chakra: number) {
  c.chakra -= chakra;
  if (c.period !== 2) return spendAction(c);
  spendExtraTraining(c);
  return false;
}

export function completeSharinganTrial(c: Campaign, score: number) {
  const trial = sharinganTrial(c);
  if (!trial || trial.notes.length || !canStudy(c, SHARINGAN_TRIAL_CH, score)) return;
  const passed = score >= SHARINGAN_TRIAL_PASS;
  if (passed) {
    if (trial.next === 2) learn(c, SHARINGAN_FOCUS, 35);
    else c.flags[THIRD_TOMOE] = true;
    addLog(c, `O Sharingan evoluiu para ${trial.next} tomoe após reconstituir os movimentos vistos em duelo.`);
  }
  return { passed, nightfall: finishStudy(c, SHARINGAN_TRIAL_CH) };
}

export function sharinganCopies(c: Campaign) {
  if (sharinganStage(c) !== 3) return [];
  return [...COPYING_ALLOWED]
    .filter(id => c.flags[COPY_PREFIX + id] === true && !Object.hasOwn(c.jutsus, id))
    .map(id => {
      const technique = JUTSUS[id];
      const missing = Object.entries(technique.requirements)
        .filter(([stat, minimum]) => c.stats[stat as Stat] < minimum)
        .map(([stat, minimum]) => `${stat} ${c.stats[stat as Stat]}/${minimum}`);
      if (technique.element && c.profile.element !== technique.element) missing.push(`Afinidade ${technique.element}`);
      return { technique, missing, cost: Math.max(5, technique.chakraCost) };
    });
}

export function completeSharinganCopy(c: Campaign, id: string, score: number) {
  const option = sharinganCopies(c).find(entry => entry.technique.id === id);
  if (!option || option.missing.length || !canStudy(c, option.cost, score)) return;
  const passed = score >= COPY_TRIAL_PASS;
  if (passed) {
    learn(c, id, 25);
    addLog(c, `Reproduziu ${option.technique.name} após praticar os selos observados com o Sharingan.`);
  }
  return { passed, nightfall: finishStudy(c, option.cost) };
}
