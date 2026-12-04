import type { MapId } from '../data/characters';
import { BOUQUETS, YAMANAKA_INO, YAMANAKA_SHOP, YAMANAKA_TABLE, type BouquetOrder } from '../data/yamanaka-shop';
import { type Campaign } from '../state/campaign';
import { geninStage } from './genin';
import { hospital } from './hospital';
import { WOODS_COMPRESS, woodsPatrolClosed } from './konoha-forest';
import { advanceLocalMission, canAdvanceLocalMission, localMissionState } from './local-missions';
import { memorialOpen } from './memorial';
import { npcAgenda } from './npc-agenda';
import { bond } from './relations';

export const FLOWER_TRUST = 8;
export const FLOWER_REWARD = { xp: 60, ryo: 50 };
const ORDER = 'floricultura-encomenda';
const VISITED = 'floricultura-visita';
const MISSION_KEY = 'missao-yamanaka-flores-da-vila';
export const FLOWER_MISSION_TITLE = 'Flores da vila';

type Place = { x: number; y: number; r: number };
function near(c: Campaign, place: Place) {
  return Math.hypot(c.x - place.x, c.y - place.y) < place.r;
}

export function flowerOrder(c: Campaign) {
  const order = c.flags[ORDER];
  if (order === 'hospital' || order === 'memorial') return order;
}

export function flowerShopKnown(c: Campaign) { return c.flags[VISITED] === true; }

export function flowerShopReady(c: Campaign) {
  return c.era === 'classico' && geninStage(c) === 'concluida';
}

export function inoAtFlowerShop(c: Campaign) {
  return c.period === 0 && npcAgenda(c).some(({ id, map, x, y }) =>
    id === 'ino' && map === YAMANAKA_INO.map && x === YAMANAKA_INO.x && y === YAMANAKA_INO.y);
}

export function flowerShopInvitation(c: Campaign) {
  return c.profile.clan === 'Yamanaka' || (c.npcs.ino?.alive && c.npcs.ino.bond.confianca >= FLOWER_TRUST);
}

function flowerMission(order: BouquetOrder) {
  const { map } = BOUQUETS[order];
  return {
    key: MISSION_KEY, title: FLOWER_MISSION_TITLE, offerMap: 'rua',
    steps: [{ id: 'preparo', label: 'Prepare o arranjo na mesa da floricultura.', map: 'rua' },
      { id: 'entrega', label: `Leve o arranjo ao ${BOUQUETS[order].recipient}.`, map }],
    eligible: (c: Campaign) => flowerShopReady(c) && (flowerShopInvitation(c) || flowerOrder(c) === order),
    suspended: woodsPatrolClosed,
    reward: { ryo: FLOWER_REWARD.ryo, items: {} },
  } as const;
}

export function flowerShopStage(c: Campaign) {
  const order = flowerOrder(c);
  if (order) return localMissionState(c, flowerMission(order));
}

export function visitFlowerShop(c: Campaign) {
  if (c.map !== 'rua' || !near(c, YAMANAKA_SHOP) || flowerShopKnown(c)) return false;
  c.flags[VISITED] = true;
  return true;
}

export function offerFlowerOrder(c: Campaign) {
  return !flowerOrder(c) && c.map === 'rua' && near(c, YAMANAKA_SHOP)
    && flowerShopReady(c) && flowerShopInvitation(c) && inoAtFlowerShop(c);
}

export function startFlowerOrder(c: Campaign, order: BouquetOrder) {
  if (!offerFlowerOrder(c) || !advanceLocalMission(c, flowerMission(order), undefined)) return false;
  c.flags[ORDER] = order;
  return true;
}

export function flowerShopSpots(c: Campaign, map: MapId) {
  if (woodsPatrolClosed(c)) return [];
  const stage = flowerShopStage(c), order = flowerOrder(c);
  if (stage === 'preparo' && map === 'rua') return [YAMANAKA_TABLE];
  if (stage === 'entrega' && order && map === BOUQUETS[order].map) return [BOUQUETS[order].spot];
  return [];
}

export function packFlowerOrder(c: Campaign, flower: string, wrapping: string) {
  const order = flowerOrder(c);
  if (!order || c.period === 2 || !near(c, YAMANAKA_TABLE)
    || !canAdvanceLocalMission(c, flowerMission(order), 'preparo')) return;
  const recipe = BOUQUETS[order];
  if (flower !== recipe.flower) return { packed: false, missing: 'flores' } as const;
  if (wrapping !== recipe.package) return { packed: false, missing: 'proteção' } as const;
  return { packed: advanceLocalMission(c, flowerMission(order), 'preparo') } as const;
}

export function flowerRecipientReady(c: Campaign, order: BouquetOrder) {
  return order === 'hospital' ? hospital(c).state === 'aberto' : memorialOpen(c);
}

export function deliverFlowerOrder(c: Campaign, order: BouquetOrder) {
  if (flowerOrder(c) !== order || !near(c, BOUQUETS[order].spot) || !flowerRecipientReady(c, order)
    || !advanceLocalMission(c, flowerMission(order), 'entrega')) return false;
  c.xp += FLOWER_REWARD.xp;
  if (order === 'hospital') c.inventory[WOODS_COMPRESS.id] = (c.inventory[WOODS_COMPRESS.id] ?? 0) + 1;
  else c.reputation++;
  bond(c, 'ino', { confianca: 4, respeito: 2 }, `Preparou e entregou o arranjo para o ${BOUQUETS[order].recipient}.`);
  return true;
}
