import type { MapId } from '../data/characters';
import { CHINOIKE_LEDGER, CHINOIKE_SEALS, type ChinoikeSeal } from '../data/chinoike-seal';
import { CHINOIKE_GAZE } from '../data/clan-techniques';
import { JUTSUS } from '../data/jutsus';
import { addLog, type Campaign } from '../state/campaign';
import { geninStage } from './genin';
import { woodsPatrolClosed } from './konoha-forest';
import { advanceLocalMission, canAdvanceLocalMission, localMissionState } from './local-missions';
import { practice } from './progression';
import { woodsSearch } from './woods-search';

export const CHINOIKE_OUTER_COST = 4;
export const CHINOIKE_GAZE_COST = JUTSUS[CHINOIKE_GAZE].chakraCost;
export const CHINOIKE_EXPEDITION_REWARD = { xp: 75, ryo: 60 };

export const CHINOIKE_EXPEDITION = {
  key: 'missao-chinoike-lacre-da-expedicao',
  title: 'O lacre da expedição',
  offerMap: 'torre',
  steps: [
    { id: 'livro', label: 'Confira o livro de rotas da expedição na ala direita da Torre do Hokage.', map: 'torre' },
    { id: 'lacres', label: 'Use a anotação do livro para localizar a chapa original na floresta. Enfraqueça a proteção antes de usar o Olhar Escarlate.', map: 'bosque' },
    { id: 'relato', label: 'Leve a folha recuperada a Aki na recepção da Torre.', map: 'torre' },
  ],
  eligible: (c: Campaign) => c.era === 'classico' && c.profile.clan === 'Chinoike'
    && Object.hasOwn(c.jutsus, CHINOIKE_GAZE) && geninStage(c) === 'concluida',
  suspended: (c: Campaign) => woodsPatrolClosed(c) || woodsSearch(c) === 'escolta',
  reward: { ryo: CHINOIKE_EXPEDITION_REWARD.ryo, items: {} },
} as const;

export function chinoikeExpeditionStage(c: Campaign) {
  if (CHINOIKE_EXPEDITION.eligible(c)) return localMissionState(c, CHINOIKE_EXPEDITION);
}

export function offerChinoikeExpedition(c: Campaign) { return canAdvanceLocalMission(c, CHINOIKE_EXPEDITION, undefined); }
export function startChinoikeExpedition(c: Campaign) { return advanceLocalMission(c, CHINOIKE_EXPEDITION, undefined); }

function near(c: Campaign, { x, y, r }: { x: number; y: number; r: number }) {
  return Math.hypot(c.x - x, c.y - y) < r;
}

function originalSeal(c: Campaign) { return CHINOIKE_SEALS[c.seed % CHINOIKE_SEALS.length]; }

export function chinoikeLedgerNote(c: Campaign) {
  return `A expedição usou a chapa com ${originalSeal(c).mark}. A outra protegia apenas uma cópia de treino.`;
}

export function chinoikeSealState(c: Campaign, seal: ChinoikeSeal) {
  const state = c.flags[seal.id];
  return state === 'enfraquecido' || state === 'replica' ? state : 'intacto';
}

export function chinoikeExpeditionSpots(c: Campaign, map: MapId) {
  if (CHINOIKE_EXPEDITION.suspended(c)) return [];
  const stage = chinoikeExpeditionStage(c);
  if (map === 'torre' && stage === 'livro') return [CHINOIKE_LEDGER];
  if (map === 'bosque' && stage === 'lacres') {
    return CHINOIKE_SEALS.filter(seal => chinoikeSealState(c, seal) !== 'replica');
  }
  return [];
}

export function copyChinoikeLedger(c: Campaign) {
  return near(c, CHINOIKE_LEDGER) && advanceLocalMission(c, CHINOIKE_EXPEDITION, 'livro');
}

export function weakenChinoikeSeal(c: Campaign, seal: ChinoikeSeal) {
  if (!near(c, seal) || chinoikeSealState(c, seal) !== 'intacto' || c.stamina < CHINOIKE_OUTER_COST
    || !canAdvanceLocalMission(c, CHINOIKE_EXPEDITION, 'lacres')) return false;
  c.stamina -= CHINOIKE_OUTER_COST;
  c.flags[seal.id] = 'enfraquecido';
  return true;
}

export function readChinoikeSeal(c: Campaign, seal: ChinoikeSeal) {
  if (!near(c, seal) || chinoikeSealState(c, seal) !== 'enfraquecido' || c.chakra < CHINOIKE_GAZE_COST
    || !canAdvanceLocalMission(c, CHINOIKE_EXPEDITION, 'lacres')) return;
  c.chakra -= CHINOIKE_GAZE_COST;
  if (seal.id !== originalSeal(c).id) {
    c.flags[seal.id] = 'replica';
    return 'replica';
  }
  advanceLocalMission(c, CHINOIKE_EXPEDITION, 'lacres');
  addLog(c, 'Usou o Olhar Escarlate sob a proteção enfraquecida e recuperou a folha da expedição.');
  return 'folha';
}

export function finishChinoikeExpedition(c: Campaign) {
  if (!advanceLocalMission(c, CHINOIKE_EXPEDITION, 'relato')) return;
  c.xp += CHINOIKE_EXPEDITION_REWARD.xp;
  c.reputation++;
  return { mastery: practice(c, CHINOIKE_GAZE, 12) };
}

export function chinoikeExpeditionLabel(c: Campaign) {
  const stage = chinoikeExpeditionStage(c);
  if (!stage) return;
  if (stage === 'concluida') return 'Concluída · Folha da expedição devolvida ao arquivo';
  if (CHINOIKE_EXPEDITION.suspended(c)) return 'Aguarde a reabertura da trilha';
  return CHINOIKE_EXPEDITION.steps.find(step => step.id === stage)?.label;
}
