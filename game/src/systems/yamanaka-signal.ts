import type { MapId } from '../data/characters';
import { YAMANAKA_PULSE } from '../data/clan-techniques';
import { JUTSUS } from '../data/jutsus';
import { YAMANAKA_LISTEN_POSTS, YAMANAKA_RETURN_POSTS } from '../data/yamanaka-signal';
import { addLog, type Campaign } from '../state/campaign';
import { geninStage } from './genin';
import { woodsPatrolClosed } from './konoha-forest';
import { advanceLocalMission, canAdvanceLocalMission, localMissionState } from './local-missions';
import { practice } from './progression';
import { bond } from './relations';
import { woodsSearch } from './woods-search';

export const YAMANAKA_LISTEN_COST = JUTSUS[YAMANAKA_PULSE].chakraCost;
export const YAMANAKA_REPLY_COST = 4;
export const YAMANAKA_EXPOSURE_COST = 4;
export const YAMANAKA_SIGNAL_PASS = 0.75;
export const YAMANAKA_SIGNAL_REWARD = { xp: 70, ryo: 55 };
const REPORT = 'yamanaka-aviso-rota';

export const YAMANAKA_SIGNAL = {
  key: 'missao-yamanaka-a-pausa-no-sinal',
  title: 'A pausa no sinal',
  offerMap: 'campo',
  steps: [
    { id: 'escuta', label: 'Use o Pulso Mental na pedra de escuta ou na clareira aberta da Floresta de Konoha.', map: 'bosque' },
    { id: 'aviso', label: 'Avise pela baliza perto da ponte sul ou registre o desvio no abrigo do outro lado do rio.', map: 'bosque' },
    { id: 'relato', label: 'Conte a Ino como avisou a ronda. Ela fica no Campo de Treino à tarde.', map: 'campo' },
  ],
  eligible: (c: Campaign) => c.era === 'classico' && c.profile.clan === 'Yamanaka'
    && Object.hasOwn(c.jutsus, YAMANAKA_PULSE) && geninStage(c) === 'concluida',
  suspended: (c: Campaign) => woodsPatrolClosed(c) || woodsSearch(c) === 'escolta',
  reward: { ryo: YAMANAKA_SIGNAL_REWARD.ryo, items: {} },
} as const;

export function yamanakaSignalStage(c: Campaign) {
  return YAMANAKA_SIGNAL.eligible(c) ? localMissionState(c, YAMANAKA_SIGNAL) : undefined;
}

export function offerYamanakaSignal(c: Campaign) {
  return c.period === 1 && canAdvanceLocalMission(c, YAMANAKA_SIGNAL, undefined);
}

export function startYamanakaSignal(c: Campaign) {
  return offerYamanakaSignal(c) && advanceLocalMission(c, YAMANAKA_SIGNAL, undefined);
}

function near(c: Campaign, post: { x: number; y: number; r: number }) {
  return Math.hypot(c.x - post.x, c.y - post.y) < post.r;
}

export function yamanakaSignalSpots(c: Campaign, map: MapId) {
  if (map !== 'bosque' || YAMANAKA_SIGNAL.suspended(c)) return [];
  const stage = yamanakaSignalStage(c);
  if (stage === 'escuta') return YAMANAKA_LISTEN_POSTS;
  return stage === 'aviso' ? YAMANAKA_RETURN_POSTS : [];
}

export function attemptYamanakaListen(c: Campaign, id: string, score: number) {
  const post = YAMANAKA_LISTEN_POSTS.find(place => place.id === id);
  if (!post || !near(c, post) || !canAdvanceLocalMission(c, YAMANAKA_SIGNAL, 'escuta')
    || c.chakra < YAMANAKA_LISTEN_COST || !Number.isFinite(score) || score < 0 || score > 1) return;
  c.chakra -= YAMANAKA_LISTEN_COST;
  const passed = score >= YAMANAKA_SIGNAL_PASS;
  const lost = !passed && post.exposed ? Math.min(YAMANAKA_EXPOSURE_COST, c.stamina) : 0;
  c.stamina -= lost;
  if (passed) {
    advanceLocalMission(c, YAMANAKA_SIGNAL, 'escuta');
    addLog(c, 'Confirmou o chamado da ronda e anotou o desvio no Diário.');
  }
  return { passed, lost };
}

export function reportYamanakaSignal(c: Campaign, id: string) {
  const post = YAMANAKA_RETURN_POSTS.find(place => place.id === id);
  if (!post || !near(c, post) || (post.route === 'mensagem' && c.chakra < YAMANAKA_REPLY_COST)
    || !advanceLocalMission(c, YAMANAKA_SIGNAL, 'aviso')) return false;
  if (post.route === 'mensagem') c.chakra -= YAMANAKA_REPLY_COST;
  c.flags[REPORT] = post.route;
  addLog(c, post.route === 'mensagem' ? 'Transmitiu o aviso mental à ronda.' : 'Registrou o desvio no livro da ronda.');
  return true;
}

export function yamanakaReport(c: Campaign) {
  return YAMANAKA_RETURN_POSTS.find(post => post.route === c.flags[REPORT])?.route;
}

export function finishYamanakaSignal(c: Campaign) {
  const report = yamanakaReport(c);
  if (c.period !== 1 || !report || !advanceLocalMission(c, YAMANAKA_SIGNAL, 'relato')) return;
  const reputation = report === 'livro' ? 2 : 0;
  c.xp += YAMANAKA_SIGNAL_REWARD.xp;
  c.reputation += reputation;
  bond(c, 'ino', { confianca: report === 'mensagem' ? 5 : 2, respeito: 3 }, 'Confirmou o sinal e orientou o retorno da ronda.');
  return { reputation, mastery: practice(c, YAMANAKA_PULSE, 12) };
}

export function yamanakaSignalLabel(c: Campaign) {
  const stage = yamanakaSignalStage(c);
  if (!stage) return;
  if (stage === 'concluida') return yamanakaReport(c) === 'mensagem' ? 'Concluída · Aviso mental transmitido' : 'Concluída · Aviso guardado no livro';
  if (YAMANAKA_SIGNAL.suspended(c)) return 'Aguarde a guarda liberar o acesso à floresta';
  return YAMANAKA_SIGNAL.steps.find(step => step.id === stage)?.label;
}
