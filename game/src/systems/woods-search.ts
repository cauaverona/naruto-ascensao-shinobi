import { SEARCH_BYPASS, SEARCH_CLUES, SEARCH_IORI, SEARCH_THREAT, TRACKING_SCROLL, WOODS_SEARCH_TITLE, type SearchClue } from '../data/woods-search';
import { WOODS_EXIT } from '../data/konoha-forest';
import type { Spot } from '../render/maps/types';
import { addLog, type Campaign } from '../state/campaign';
import { geninStage } from './genin';
import { BYAKUGAN_SCAN_COST, knowsByakuganScan } from './heritage';
import { woodsPatrolClosed } from './konoha-forest';

const KEY = 'bosque-iori';
const OUTCOME = 'bosque-iori-abordagem';
const SCOUTED = 'bosque-iori-visao';
const STAGES = ['pistas', 'localizado', 'escolta', 'relato', 'concluida'] as const;
export const WOODS_SEARCH_REWARD = { xp: 90, ryo: 80, reputation: 3 };
export const DIVERSION_PASS = 0.5;

export function woodsSearch(c: Campaign) {
  const stored = STAGES.find(stage => c.flags[KEY] === stage);
  if (stored === 'pistas' && !pendingSearchClues(c).length) return 'abordagem';
  return stored;
}

export function pendingSearchClues(c: Campaign) {
  return SEARCH_CLUES.filter(clue => c.flags[clue.id] !== true);
}

export function woodsSearchSpots(c: Campaign): Spot[] {
  if (woodsPatrolClosed(c)) return [];
  switch (woodsSearch(c)) {
    case 'pistas': return pendingSearchClues(c);
    case 'abordagem': return knowsByakuganScan(c) && c.flags[SCOUTED] === true ? [SEARCH_THREAT, SEARCH_BYPASS] : [SEARCH_THREAT];
    case 'localizado': return [SEARCH_IORI];
    default: return [];
  }
}

export function woodsSearchAvailable(c: Campaign) {
  const stage = geninStage(c);
  return !woodsPatrolClosed(c) && !woodsSearch(c) && (stage === 'ondas' || stage === 'concluida');
}

export function offerWoodsSearch(c: Campaign) {
  return c.map === 'torre' && woodsSearchAvailable(c);
}

export function woodsSouthTrailBusy(c: Campaign) {
  const stage = woodsSearch(c);
  return stage === 'abordagem' || stage === 'localizado' || stage === 'escolta';
}

export function startWoodsSearch(c: Campaign) {
  if (!offerWoodsSearch(c)) return false;
  c.flags[KEY] = 'pistas';
  addLog(c, `Missão de Konoha aceita: ${WOODS_SEARCH_TITLE}.`);
  return true;
}

export function recordSearchClue(c: Campaign, id: SearchClue) {
  if (c.map !== 'bosque' || woodsPatrolClosed(c) || woodsSearch(c) !== 'pistas'
    || !pendingSearchClues(c).some(clue => clue.id === id)) return false;
  c.flags[id] = true;
  return true;
}

type Approach = { kind: 'enfrentou'; won: boolean } | { kind: 'despistou'; score: number } | { kind: 'contornou' };

export function scoutWoodsThreat(c: Campaign) {
  if (c.map !== 'bosque' || woodsPatrolClosed(c) || woodsSearch(c) !== 'abordagem' || !knowsByakuganScan(c)
    || c.flags[SCOUTED] === true || c.chakra < BYAKUGAN_SCAN_COST
    || Math.hypot(c.x - SEARCH_THREAT.x, c.y - SEARCH_THREAT.y) >= SEARCH_THREAT.r) return false;
  c.chakra -= BYAKUGAN_SCAN_COST;
  c.flags[SCOUTED] = true;
  addLog(c, 'O Byakugan revelou onde a vigia de Sabi perde a trilha atrás das pedras.');
  return true;
}

export function passWoodsThreat(c: Campaign, approach: Approach) {
  if (c.map !== 'bosque' || woodsPatrolClosed(c) || woodsSearch(c) !== 'abordagem') return false;
  const success = approach.kind === 'enfrentou' ? approach.won : approach.kind === 'despistou'
    ? Number.isFinite(approach.score) && approach.score >= DIVERSION_PASS && approach.score <= 1
    : knowsByakuganScan(c) && c.flags[SCOUTED] === true
      && Math.hypot(c.x - SEARCH_BYPASS.x, c.y - SEARCH_BYPASS.y) < SEARCH_BYPASS.r;
  if (!success) return false;
  c.flags[OUTCOME] = approach.kind;
  c.flags[KEY] = 'localizado';
  return true;
}

export function startWoodsEscort(c: Campaign) {
  if (c.map !== 'bosque' || woodsPatrolClosed(c) || woodsSearch(c) !== 'localizado') return false;
  c.flags[KEY] = 'escolta';
  return true;
}

export function finishWoodsEscort(c: Campaign) {
  if (c.map !== 'bosque' || woodsPatrolClosed(c) || woodsSearch(c) !== 'escolta'
    || c.x < WOODS_EXIT.x || c.x > WOODS_EXIT.x + WOODS_EXIT.w
    || c.y < WOODS_EXIT.y || c.y > WOODS_EXIT.y + WOODS_EXIT.h) return false;
  c.flags[KEY] = 'relato';
  addLog(c, 'Iori retornou ao Campo de Treino em segurança.');
  return true;
}

export function finishWoodsSearch(c: Campaign) {
  if (c.map !== 'torre' || woodsPatrolClosed(c) || woodsSearch(c) !== 'relato') return false;
  c.flags[KEY] = 'concluida';
  c.xp += WOODS_SEARCH_REWARD.xp;
  c.ryo += WOODS_SEARCH_REWARD.ryo;
  c.reputation += WOODS_SEARCH_REWARD.reputation;
  c.inventory[TRACKING_SCROLL.id] = 1;
  addLog(c, c.flags[OUTCOME] === 'enfrentou'
    ? 'Iori voltou. O relatório registrou que a trilha foi liberada após o confronto.'
    : 'Iori voltou. O relatório registrou que a busca evitou um confronto na trilha.');
  return true;
}

export function woodsSearchLabel(c: Campaign) {
  const stage = woodsSearch(c);
  if (!stage) return;
  if (stage === 'concluida') return 'Concluída · Pergaminho de rastreio entregue';
  if (woodsPatrolClosed(c)) return 'Aguarde a patrulha reabrir a Floresta de Konoha';
  switch (stage) {
    case 'pistas': return `Floresta de Konoha · ${SEARCH_CLUES.length - pendingSearchClues(c).length}/${SEARCH_CLUES.length} pistas`;
    case 'abordagem': return knowsByakuganScan(c) && c.flags[SCOUTED] === true
      ? 'Ponte sul · Procure a faixa baixa a leste da vigia' : 'Siga as pistas até a trilha da ponte sul';
    case 'localizado': return 'Procure Iori na subida a leste da ponte sul';
    case 'escolta': return 'Leve Iori para o Campo de Treino pela saída oeste';
    case 'relato': return 'Apresente o relatório a Aki, na Torre do Hokage';
  }
}
