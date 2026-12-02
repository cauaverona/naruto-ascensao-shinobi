import type { MapId } from '../data/characters';
import { NARA_SHADOW } from '../data/clan-techniques';
import { JUTSUS } from '../data/jutsus';
import { NARA_LAST_STEP, NARA_LOOKOUT, NARA_POSTS, naraCastResult } from '../data/nara-crossing';
import { addLog, type Campaign } from '../state/campaign';
import { geninStage } from './genin';
import { woodsPatrolClosed } from './konoha-forest';
import { advanceLocalMission, canAdvanceLocalMission, localMissionState } from './local-missions';
import { practice } from './progression';
import { bond } from './relations';
import { woodsSearch } from './woods-search';

export const NARA_FIELD_COST = JUTSUS[NARA_SHADOW].chakraCost;
export const NARA_REWARD = { xp: 70, ryo: 55, practice: 14 };
const CROSSING_POST = 'nara-ronda-cabeceira';

export const NARA_CROSSING = {
  key: 'missao-nara-entre-as-sombras',
  title: 'Entre as sombras da ponte',
  offerMap: 'campo',
  steps: [
    { id: 'observacao', label: 'Leia o marco no caminho da ponte norte, na Floresta de Konoha.', map: 'bosque' },
    { id: 'travessia', label: 'Escolha uma cabeceira da ponte norte e observe a travessia à tarde.', map: 'bosque' },
    { id: 'relato', label: 'Relate a travessia a Shikamaru no Campo de Treino à tarde.', map: 'campo' },
  ],
  eligible: (c: Campaign) => c.era === 'classico' && c.profile.clan === 'Nara'
    && Object.hasOwn(c.jutsus, NARA_SHADOW) && geninStage(c) === 'concluida',
  suspended: (c: Campaign) => woodsPatrolClosed(c) || woodsSearch(c) === 'escolta',
  reward: { ryo: NARA_REWARD.ryo, items: {} },
} as const;

export function naraCrossingStage(c: Campaign) {
  return NARA_CROSSING.eligible(c) ? localMissionState(c, NARA_CROSSING) : undefined;
}

export function offerNaraCrossing(c: Campaign) {
  return c.period === 1 && canAdvanceLocalMission(c, NARA_CROSSING, undefined);
}

export function startNaraCrossing(c: Campaign) {
  return offerNaraCrossing(c) && advanceLocalMission(c, NARA_CROSSING, undefined);
}

function nearby(c: Campaign, spot: { x: number; y: number; r: number }) {
  return Math.hypot(c.x - spot.x, c.y - spot.y) < spot.r;
}

export function naraCrossingSpots(c: Campaign, map: MapId) {
  if (map !== 'bosque' || NARA_CROSSING.suspended(c)) return [];
  const stage = naraCrossingStage(c);
  if (stage === 'observacao') return [NARA_LOOKOUT];
  return stage === 'travessia' ? NARA_POSTS : [];
}

export function readNaraLookout(c: Campaign) {
  if (!nearby(c, NARA_LOOKOUT) || !advanceLocalMission(c, NARA_CROSSING, 'observacao')) return false;
  addLog(c, 'Anotou onde o mensageiro de treino exibe a faixa azul.');
  return true;
}

export function castNaraCrossing(c: Campaign, id: string, step: number) {
  const post = NARA_POSTS.find(item => item.id === id);
  if (!post || !Number.isInteger(step) || step < 0 || step > NARA_LAST_STEP || !nearby(c, post) || c.period !== 1
    || c.chakra < NARA_FIELD_COST || !canAdvanceLocalMission(c, NARA_CROSSING, 'travessia')) return;
  c.chakra -= NARA_FIELD_COST;
  const result = naraCastResult(post, step);
  if (result.passed) {
    advanceLocalMission(c, NARA_CROSSING, 'travessia');
    c.flags[CROSSING_POST] = post.id;
  }
  return result;
}

export function naraSuccessfulPost(c: Campaign) {
  return NARA_POSTS.find(post => post.id === c.flags[CROSSING_POST]);
}

export function finishNaraCrossing(c: Campaign) {
  if (c.period !== 1 || !advanceLocalMission(c, NARA_CROSSING, 'relato')) return;
  c.xp += NARA_REWARD.xp;
  bond(c, 'shikamaru', { respeito: 4, confianca: 3 }, 'Planejou uma interceptação e compartilhou o ponto cego da ronda.');
  return { mastery: practice(c, NARA_SHADOW, NARA_REWARD.practice) };
}

export function naraCrossingLabel(c: Campaign) {
  const stage = naraCrossingStage(c);
  if (!stage) return;
  if (stage === 'concluida') return 'Concluída · Travessia registrada com Shikamaru';
  if (NARA_CROSSING.suspended(c)) return 'Aguarde a guarda liberar a ponte';
  return NARA_CROSSING.steps.find(step => step.id === stage)?.label;
}
