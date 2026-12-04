import type { MapId } from '../data/characters';
import { HYOTON, HYOTON_GUARD, JUTSUS } from '../data/jutsus';
import { onYukiIce, YUKI_BANK, YUKI_GAUGE, YUKI_ROPE } from '../data/yuki-gauge';
import { addLog, type Campaign } from '../state/campaign';
import { geninStage } from './genin';
import { woodsPatrolClosed } from './konoha-forest';
import { advanceLocalMission, canAdvanceLocalMission, localMissionState } from './local-missions';
import { practice } from './progression';
import { woodsSearch } from './woods-search';

export const YUKI_ICE_COST = JUTSUS[HYOTON].chakraCost;
export const YUKI_GUARD_COST = JUTSUS[HYOTON_GUARD].chakraCost;
export const YUKI_ROPE_COST = 5;
export const YUKI_GAUGE_REWARD = { xp: 80, ryo: 55 };
const ROPE_KEY = 'yuki-regua-amarras';
const REINFORCEMENT_KEY = 'yuki-regua-apoio';

export const YUKI_SURVEY = {
  key: 'missao-yuki-marca-da-cheia',
  title: 'A marca da cheia',
  offerMap: 'campo',
  steps: [
    { id: 'margem', label: 'Use os Estilhaços de Gelo no apoio da ponte norte da Floresta de Konoha.', map: 'bosque' },
    { id: 'reforco', label: 'Estabilize o gelo com a Guarda Cristalina ou as amarras da ronda.', map: 'bosque' },
    { id: 'leitura', label: 'Caminhe sobre o gelo e confira a régua de cheia sob a ponte.', map: 'bosque' },
    { id: 'relato', label: 'Registre a leitura no caderno da família, na Pedra de meditação do Campo de Treino.', map: 'campo' },
  ],
  eligible: (c: Campaign) => c.era === 'classico' && c.profile.clan === 'Yuki'
    && Object.hasOwn(c.jutsus, HYOTON) && geninStage(c) === 'concluida',
  suspended: (c: Campaign) => woodsPatrolClosed(c) || woodsSearch(c) === 'escolta',
  reward: { ryo: YUKI_GAUGE_REWARD.ryo, items: {} },
} as const;

export function yukiSurveyStage(c: Campaign) {
  if (YUKI_SURVEY.eligible(c)) return localMissionState(c, YUKI_SURVEY);
}

export function offerYukiSurvey(c: Campaign) { return canAdvanceLocalMission(c, YUKI_SURVEY, undefined); }
export function startYukiSurvey(c: Campaign) { return advanceLocalMission(c, YUKI_SURVEY, undefined); }

function near(c: Campaign, { x, y, r }: { x: number; y: number; r: number }) {
  return Math.hypot(c.x - x, c.y - y) < r;
}

export function yukiRopeState(c: Campaign) {
  const state = c.flags[ROPE_KEY];
  return state === 'procurar' || state === 'recolhida' ? state : undefined;
}

export function yukiReinforcement(c: Campaign) {
  const state = c.flags[REINFORCEMENT_KEY];
  return state === 'guarda' || state === 'amarras' ? state : undefined;
}

export function yukiIcePath(c: Campaign) {
  const stage = yukiSurveyStage(c);
  return !!yukiReinforcement(c) && (stage === 'leitura' || stage === 'relato');
}

export function yukiSurveySpots(c: Campaign, map: MapId) {
  if (map !== 'bosque' || YUKI_SURVEY.suspended(c)) return [];
  const stage = yukiSurveyStage(c);
  if (stage === 'margem') return [YUKI_BANK];
  if (stage === 'reforco') return yukiRopeState(c) === 'procurar' ? [YUKI_BANK, YUKI_ROPE] : [YUKI_BANK];
  if (stage === 'leitura') return [YUKI_GAUGE];
  return [];
}

export function formYukiIce(c: Campaign) {
  if (!near(c, YUKI_BANK) || c.chakra < YUKI_ICE_COST || !advanceLocalMission(c, YUKI_SURVEY, 'margem')) return false;
  c.chakra -= YUKI_ICE_COST;
  return true;
}

export function planYukiRope(c: Campaign) {
  if (yukiRopeState(c) || !near(c, YUKI_BANK) || !canAdvanceLocalMission(c, YUKI_SURVEY, 'reforco')) return false;
  c.flags[ROPE_KEY] = 'procurar';
  return true;
}

export function collectYukiRope(c: Campaign) {
  if (yukiRopeState(c) !== 'procurar' || !near(c, YUKI_ROPE) || !canAdvanceLocalMission(c, YUKI_SURVEY, 'reforco')) return false;
  c.flags[ROPE_KEY] = 'recolhida';
  return true;
}

export function stabilizeYukiIce(c: Campaign, method: 'guarda' | 'amarras') {
  if (!near(c, YUKI_BANK)) return false;
  const guard = method === 'guarda';
  const ready = guard ? Object.hasOwn(c.jutsus, HYOTON_GUARD) && c.chakra >= YUKI_GUARD_COST
    : yukiRopeState(c) === 'recolhida' && c.stamina >= YUKI_ROPE_COST;
  if (!ready || !advanceLocalMission(c, YUKI_SURVEY, 'reforco')) return false;
  if (guard) c.chakra -= YUKI_GUARD_COST;
  else c.stamina -= YUKI_ROPE_COST;
  c.flags[REINFORCEMENT_KEY] = method;
  return true;
}

export function readYukiGauge(c: Campaign) {
  if (!yukiIcePath(c) || !onYukiIce(c.x, c.y) || !near(c, YUKI_GAUGE)
    || !advanceLocalMission(c, YUKI_SURVEY, 'leitura')) return false;
  addLog(c, 'Conferiu a marca de cheia da antiga ronda na régua sob a ponte.');
  return true;
}

export function finishYukiSurvey(c: Campaign) {
  const method = yukiReinforcement(c);
  if (!method || !advanceLocalMission(c, YUKI_SURVEY, 'relato')) return;
  c.xp += YUKI_GAUGE_REWARD.xp;
  return {
    mastery: practice(c, HYOTON, 12),
    guardMastery: method === 'guarda' ? practice(c, HYOTON_GUARD, 8) : 0,
  };
}

export function yukiSurveyLabel(c: Campaign) {
  const stage = yukiSurveyStage(c);
  if (!stage) return;
  if (stage === 'concluida') return 'Concluída · Medida registrada no caderno da família';
  if (YUKI_SURVEY.suspended(c)) return 'Aguarde a reabertura da trilha da floresta';
  if (stage === 'reforco') {
    const rope = yukiRopeState(c);
    if (rope === 'procurar') return 'Recolha as amarras no caminho do abrigo.';
    if (rope === 'recolhida') return 'Volte ao apoio da ponte para firmar as amarras no gelo.';
  }
  return YUKI_SURVEY.steps.find(step => step.id === stage)?.label;
}
