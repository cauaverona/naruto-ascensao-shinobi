import { NARA_GROUNDS_TITLE, NARA_TRAILS, NARA_WARDEN, type NaraTrail } from '../data/nara-grounds';
import { addLog, type Campaign } from '../state/campaign';
import { woodsPatrolClosed } from './konoha-forest';
import { advanceLocalMission, canAdvanceLocalMission, localMissionState } from './local-missions';
import { train } from './progression';
import { bond } from './relations';
import { woodsSearch } from './woods-search';

export const NARA_GROUNDS_TRUST = 8;
export const NARA_ROUTE_COST = 4;
export const NARA_ROUTE_REWARD = { xp: 60, ryo: 45 };
const DISCOVERED = 'nara-bosque-visita';
const SAFE_TRAIL = 'nara-bosque-trilha-segura';
const READ_TRAIL = { norte: 'nara-bosque-leu-norte', sul: 'nara-bosque-leu-sul' } as const;

export function naraGroundsOpen(c: Campaign) {
  return c.era === 'classico' && (c.rank === 'Genin' || c.rank === 'Chūnin') && !woodsPatrolClosed(c);
}

export function naraGroundsDiscovered(c: Campaign) { return c.flags[DISCOVERED] === true; }

export function naraGroundsAccess(c: Campaign) {
  if (c.profile.clan === 'Nara') return 'morador';
  const shikamaru = c.npcs.shikamaru;
  return shikamaru?.alive && shikamaru.bond.confianca >= NARA_GROUNDS_TRUST ? 'convidado' : 'visitante';
}

export const NARA_GROUNDS = {
  key: 'missao-nara-ronda-dos-cervos',
  title: 'A ronda dos cervos',
  offerMap: 'bosque',
  steps: [
    { id: 'pistas', label: 'Observe a fita do aceiro norte e a estaca da baixada ao sul.', map: 'bosque' },
    { id: 'rota', label: 'Compare as duas observações no Diário e sinalize a trilha livre.', map: 'bosque' },
    { id: 'relato', label: `Confirme a rota com Ren no ${NARA_GROUNDS_TITLE}.`, map: 'bosque' },
  ],
  eligible: (c: Campaign) => c.era === 'classico' && (c.rank === 'Genin' || c.rank === 'Chūnin')
    && (naraGroundsAccess(c) !== 'visitante' || !!naraSafeTrail(c)),
  suspended: (c: Campaign) => !naraGroundsOpen(c) || woodsSearch(c) === 'escolta',
  reward: { ryo: NARA_ROUTE_REWARD.ryo, items: {} },
} as const;

export function naraSafeTrail(c: Campaign) {
  const route = c.flags[SAFE_TRAIL];
  if (route === 'norte' || route === 'sul') return route;
}

export function naraGroundsStage(c: Campaign) {
  if (NARA_GROUNDS.eligible(c)) return localMissionState(c, NARA_GROUNDS);
}

export function naraMarkedTrail(c: Campaign) {
  const stage = naraGroundsStage(c);
  return stage === 'relato' || stage === 'concluida' ? naraSafeTrail(c) : undefined;
}

export function naraTrailReads(c: Campaign): NaraTrail[] {
  return (['norte', 'sul'] as const).filter(route => c.flags[READ_TRAIL[route]] === true);
}

function near(c: Campaign, { x, y, r }: { x: number; y: number; r: number }) {
  return c.map === 'bosque' && Math.hypot(c.x - x, c.y - y) < r;
}

export function meetNaraWarden(c: Campaign) {
  if (!naraGroundsOpen(c) || !near(c, NARA_WARDEN) || naraGroundsDiscovered(c)) return false;
  c.flags[DISCOVERED] = true;
  return true;
}

export function offerNaraGrounds(c: Campaign) {
  return c.period !== 2 && near(c, NARA_WARDEN) && canAdvanceLocalMission(c, NARA_GROUNDS, undefined);
}

export function startNaraGrounds(c: Campaign) {
  if (!offerNaraGrounds(c) || !advanceLocalMission(c, NARA_GROUNDS, undefined)) return false;
  c.flags[SAFE_TRAIL] = (c.seed + c.day) % 2 === 0 ? 'norte' : 'sul';
  c.flags[DISCOVERED] = true;
  return true;
}

export function naraGroundsSpots(c: Campaign) {
  if (NARA_GROUNDS.suspended(c)) return [];
  const stage = naraGroundsStage(c);
  return stage === 'pistas' || stage === 'rota' ? Object.values(NARA_TRAILS) : [];
}

export function observeNaraTrail(c: Campaign, route: NaraTrail) {
  if (!near(c, NARA_TRAILS[route]) || !canAdvanceLocalMission(c, NARA_GROUNDS, 'pistas')) return false;
  c.flags[READ_TRAIL[route]] = true;
  if (naraTrailReads(c).length === 2) advanceLocalMission(c, NARA_GROUNDS, 'pistas');
  return true;
}

export function markNaraRoute(c: Campaign, route: NaraTrail) {
  if (!near(c, NARA_TRAILS[route]) || c.stamina < NARA_ROUTE_COST || !canAdvanceLocalMission(c, NARA_GROUNDS, 'rota')) return;
  if (route !== naraSafeTrail(c)) return { marked: false };
  if (!advanceLocalMission(c, NARA_GROUNDS, 'rota')) return;
  c.stamina -= NARA_ROUTE_COST;
  addLog(c, 'Sinalizou para Ren uma passagem que evita o trecho usado pelos cervos.');
  return { marked: true };
}

export function finishNaraGrounds(c: Campaign) {
  if (c.period === 2 || !near(c, NARA_WARDEN) || !advanceLocalMission(c, NARA_GROUNDS, 'relato')) return false;
  c.xp += NARA_ROUTE_REWARD.xp;
  train(c, 'Inteligência', .5);
  train(c, 'Percepção', .4);
  bond(c, 'shikamaru', { respeito: 3, confianca: 3 }, 'Confirmou uma rota segura para a ronda no Bosque dos Cervos.');
  return true;
}

export function naraGroundsLabel(c: Campaign) {
  const stage = naraGroundsStage(c);
  if (!stage) return;
  if (stage === 'concluida') return 'Concluída · Ren registrou a rota da patrulha';
  if (NARA_GROUNDS.suspended(c)) return 'Pausada · Aguarde a reabertura da trilha da ronda';
  if (stage === 'pistas') return `${NARA_GROUNDS.steps[0].label} ${naraTrailReads(c).length}/2 observações.`;
  return NARA_GROUNDS.steps.find(step => step.id === stage)?.label;
}
