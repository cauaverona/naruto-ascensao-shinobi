import type { MapId } from '../data/characters';
import { SARUTOBI_EMBERS } from '../data/clan-techniques';
import { JUTSUS } from '../data/jutsus';
import { SARUTOBI_BEACON, SARUTOBI_POSTS, SARUTOBI_WINDSOCK, type SarutobiPost } from '../data/sarutobi-signal';
import { addLog, type Campaign } from '../state/campaign';
import { geninStage } from './genin';
import { woodsPatrolClosed } from './konoha-forest';
import { advanceLocalMission, canAdvanceLocalMission, localMissionState } from './local-missions';
import { practice } from './progression';
import { bond } from './relations';
import { woodsSearch } from './woods-search';

export const SARUTOBI_FIELD_COST = JUTSUS[SARUTOBI_EMBERS].chakraCost;
export const SARUTOBI_SCREEN_COST = 4;
export const SARUTOBI_REWARD = { xp: 70, ryo: 55 };
const POST_KEY = 'sarutobi-brasa-posto';
const METHOD_KEY = 'sarutobi-brasa-metodo';

export const SARUTOBI_SIGNAL = {
  key: 'missao-sarutobi-sinal-entre-margens',
  title: 'Sinal entre as margens',
  offerMap: 'campo',
  steps: [
    { id: 'vento', label: 'Confira a fita de vento na clareira da Floresta de Konoha.', map: 'bosque' },
    { id: 'sinal', label: 'Escolha um braseiro e use a Brasa de Cobertura para sinalizar a ronda.', map: 'bosque' },
    { id: 'resposta', label: 'Atravesse e confira a lanterna de resposta na margem leste da ponte norte.', map: 'bosque' },
    { id: 'relato', label: 'Conte a Asuma como fez o sinal. Ele fica no Campo de Treino à tarde.', map: 'campo' },
  ],
  eligible: (c: Campaign) => c.era === 'classico' && c.profile.clan === 'Sarutobi'
    && Object.hasOwn(c.jutsus, SARUTOBI_EMBERS) && geninStage(c) === 'concluida',
  suspended: (c: Campaign) => woodsPatrolClosed(c) || woodsSearch(c) === 'escolta',
  reward: { ryo: SARUTOBI_REWARD.ryo, items: {} },
} as const;

export function sarutobiSignalStage(c: Campaign) {
  if (SARUTOBI_SIGNAL.eligible(c)) return localMissionState(c, SARUTOBI_SIGNAL);
}

export function offerSarutobiSignal(c: Campaign) {
  return c.period === 1 && canAdvanceLocalMission(c, SARUTOBI_SIGNAL, undefined);
}

export function startSarutobiSignal(c: Campaign) {
  return offerSarutobiSignal(c) && advanceLocalMission(c, SARUTOBI_SIGNAL, undefined);
}

function near(c: Campaign, { x, y, r }: { x: number; y: number; r: number }) {
  return Math.hypot(c.x - x, c.y - y) < r;
}

export function sarutobiTailwind(c: Campaign): SarutobiPost {
  return c.seed % 2 === 0 ? SARUTOBI_POSTS[0] : SARUTOBI_POSTS[1];
}

export function sarutobiSignalSpots(c: Campaign, map: MapId) {
  if (map !== 'bosque' || SARUTOBI_SIGNAL.suspended(c)) return [];
  const stage = sarutobiSignalStage(c);
  if (stage === 'vento') return [SARUTOBI_WINDSOCK];
  if (stage === 'sinal') return SARUTOBI_POSTS;
  if (stage === 'resposta') return [SARUTOBI_BEACON];
  return [];
}

export function recordSarutobiWind(c: Campaign) {
  return near(c, SARUTOBI_WINDSOCK) && advanceLocalMission(c, SARUTOBI_SIGNAL, 'vento');
}

export function castSarutobiSignal(c: Campaign, id: string, method: 'direto' | 'anteparo') {
  const post = SARUTOBI_POSTS.find(candidate => id === candidate.id);
  const stamina = method === 'anteparo' ? SARUTOBI_SCREEN_COST : 0;
  if (!post || !near(c, post) || c.chakra < SARUTOBI_FIELD_COST || c.stamina < stamina
    || !canAdvanceLocalMission(c, SARUTOBI_SIGNAL, 'sinal')) return;
  c.chakra -= SARUTOBI_FIELD_COST;
  c.stamina -= stamina;
  if (method === 'direto' && post.id !== sarutobiTailwind(c).id) return 'dispersou';
  advanceLocalMission(c, SARUTOBI_SIGNAL, 'sinal');
  c.flags[POST_KEY] = id;
  c.flags[METHOD_KEY] = method;
  return 'enviado';
}

export function sarutobiSignalReport(c: Campaign) {
  const post = SARUTOBI_POSTS.find(candidate => candidate.id === c.flags[POST_KEY]);
  const method = c.flags[METHOD_KEY];
  if (post && (method === 'direto' || method === 'anteparo')) return { post, method };
}

export function confirmSarutobiReply(c: Campaign) {
  if (!sarutobiSignalReport(c) || !near(c, SARUTOBI_BEACON) || !advanceLocalMission(c, SARUTOBI_SIGNAL, 'resposta')) return false;
  addLog(c, 'Conferiu a luz de resposta da ronda do outro lado do riacho.');
  return true;
}

export function finishSarutobiSignal(c: Campaign) {
  const report = sarutobiSignalReport(c);
  if (!report || c.period !== 1 || !advanceLocalMission(c, SARUTOBI_SIGNAL, 'relato')) return;
  c.xp += SARUTOBI_REWARD.xp;
  bond(c, 'asuma', { respeito: 3, confianca: 4 }, 'Usou a Brasa de Cobertura e verificou a resposta antes de voltar.');
  return { mastery: practice(c, SARUTOBI_EMBERS, 12) };
}

export function sarutobiSignalLabel(c: Campaign) {
  const stage = sarutobiSignalStage(c);
  if (stage === 'concluida') return 'Concluída · A ronda recebeu o sinal';
  if (!stage) return;
  if (SARUTOBI_SIGNAL.suspended(c)) return 'A ronda espera a guarda liberar a trilha';
  return SARUTOBI_SIGNAL.steps.find(step => step.id === stage)?.label;
}
