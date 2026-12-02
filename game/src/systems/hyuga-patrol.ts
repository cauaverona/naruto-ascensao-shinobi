import { HYUGA_LOOKOUTS, HYUGA_PALMS, HYUGA_WARD } from '../data/hyuga-patrol';
import { JUTSUS } from '../data/jutsus';
import type { Stat } from '../data/stats';
import { addLog, type Campaign } from '../state/campaign';
import { geninStage } from './genin';
import { BYAKUGAN_SCAN_COST, knowsByakuganScan } from './heritage';
import { woodsPatrolClosed } from './konoha-forest';
import { advanceLocalMission, canAdvanceLocalMission, localMissionState } from './local-missions';
import { learn } from './progression';
import { bond } from './relations';
import { spendAction } from './world';
import { woodsSearch } from './woods-search';

const SCAN_PASS = 0.75;
export const PALMS_PASS = 2 / 3;
export const PALMS_TRAIN_CH = 6;
export const PALMS_TRAIN_RES = 5;
export const HYUGA_PATROL_REWARD = { xp: 70, ryo: 60 };

export const HYUGA_PATROL = {
  key: 'missao-ronda-hyuga',
  title: 'A ronda do ponto cego',
  offerMap: 'campo',
  steps: [
    { id: 'sondagem', label: 'Leia os sinais das duas pontes com o Byakugan.', map: 'bosque' },
    { id: 'relato', label: 'Conte a Hinata o que aconteceu. Ela treina no Campo à tarde.', map: 'campo' },
  ],
  eligible: (c: Campaign) => knowsByakuganScan(c) && geninStage(c) === 'concluida',
  suspended: (c: Campaign) => woodsPatrolClosed(c) || woodsSearch(c) === 'escolta',
  reward: { ryo: HYUGA_PATROL_REWARD.ryo, items: {} },
} as const;

export function hyugaPatrolStage(c: Campaign) {
  return HYUGA_PATROL.eligible(c) ? localMissionState(c, HYUGA_PATROL) : undefined;
}

export function offerHyugaPatrol(c: Campaign) {
  return canAdvanceLocalMission(c, HYUGA_PATROL, undefined);
}

export function startHyugaPatrol(c: Campaign) {
  return advanceLocalMission(c, HYUGA_PATROL, undefined);
}

export function hyugaPatrolNotes(c: Campaign) {
  return HYUGA_LOOKOUTS.filter(lookout => c.flags[lookout.id] === true);
}

export function hyugaPatrolSpots(c: Campaign) {
  if (hyugaPatrolStage(c) !== 'sondagem' || HYUGA_PATROL.suspended(c)) return [];
  const pending = HYUGA_LOOKOUTS.filter(lookout => c.flags[lookout.id] !== true);
  return pending.length ? pending : [HYUGA_WARD];
}

function nearby(c: Campaign, spot: { x: number; y: number; r: number }) {
  return Math.hypot(c.x - spot.x, c.y - spot.y) < spot.r;
}

export function attemptHyugaScan(c: Campaign, id: string, score: number) {
  if (!canAdvanceLocalMission(c, HYUGA_PATROL, 'sondagem') || c.chakra < BYAKUGAN_SCAN_COST
    || !Number.isFinite(score) || score < 0 || score > 1) return;
  const lookout = HYUGA_LOOKOUTS.find(spot => spot.id === id);
  if (!lookout || c.flags[id] === true || !nearby(c, lookout)) return;
  c.chakra -= BYAKUGAN_SCAN_COST;
  const passed = score >= SCAN_PASS;
  if (passed) {
    c.flags[id] = true;
    addLog(c, `Leu o fluxo de chakra em ${lookout.label.toLocaleLowerCase('pt-BR')}.`);
  }
  return { passed };
}

export function releaseHyugaWard(c: Campaign, choice: string) {
  if (choice !== 'desvio' || !nearby(c, HYUGA_WARD) || hyugaPatrolNotes(c).length !== HYUGA_LOOKOUTS.length) return false;
  return advanceLocalMission(c, HYUGA_PATROL, 'sondagem');
}

export function finishHyugaPatrol(c: Campaign) {
  if (!advanceLocalMission(c, HYUGA_PATROL, 'relato')) return false;
  c.xp += HYUGA_PATROL_REWARD.xp;
  bond(c, 'hinata', { amizade: 3, confianca: 4 }, 'Conferiu os dois sinais e recuperou a passagem da patrulha.');
  return true;
}

export function hyugaPatrolLabel(c: Campaign) {
  const stage = hyugaPatrolStage(c);
  if (stage === 'concluida') return 'Concluída · Procure Neji para seguir com o Jūken';
  if (stage && HYUGA_PATROL.suspended(c)) return 'Aguarde a patrulha liberar a floresta';
  if (stage === 'relato') return HYUGA_PATROL.steps[1].label;
  if (stage === 'sondagem') {
    const notes = hyugaPatrolNotes(c).length;
    return notes === HYUGA_LOOKOUTS.length ? 'Floresta · Investigue o selo revelado na margem leste'
      : `Floresta · ${notes}/${HYUGA_LOOKOUTS.length} postos conferidos`;
  }
}

export function hyugaPalmsTrial(c: Campaign) {
  if (hyugaPatrolStage(c) !== 'concluida' || Object.hasOwn(c.jutsus, HYUGA_PALMS)) return;
  const technique = JUTSUS[HYUGA_PALMS];
  const missing = Object.entries(technique.requirements)
    .filter(([stat, minimum]) => c.stats[stat as Stat] < minimum)
    .map(([stat, minimum]) => `${stat} ${c.stats[stat as Stat]}/${minimum}`);
  const mastery = Math.floor(c.jutsus['juken-inicial']);
  if (mastery < 50) missing.push(`Palma do Jūken ${mastery}/50%`);
  return { technique, missing };
}

export function attemptHyugaPalms(c: Campaign, score: number) {
  const trial = hyugaPalmsTrial(c);
  if (c.map !== 'campo' || c.period !== 1 || c.actions < 1 || !trial || trial.missing.length
    || c.chakra < PALMS_TRAIN_CH || c.stamina < PALMS_TRAIN_RES || !Number.isFinite(score) || score < 0 || score > 1) return;
  c.chakra -= PALMS_TRAIN_CH;
  c.stamina -= PALMS_TRAIN_RES;
  const passed = score >= PALMS_PASS;
  if (passed) {
    learn(c, HYUGA_PALMS, 35);
    bond(c, 'neji', { respeito: 3 }, 'Executou o exercício de precisão dos Oito Trigramas.');
    addLog(c, 'Aprendeu as Duas Palmas com Neji depois da ronda da floresta.');
  }
  return { passed, nightfall: spendAction(c) };
}
