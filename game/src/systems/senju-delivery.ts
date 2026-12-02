import type { MapId } from '../data/characters';
import { SENJU_BREATH, senjuBreathRecovery } from '../data/clan-techniques';
import { JUTSUS } from '../data/jutsus';
import { SENJU_CROSSINGS, SENJU_LOAD, SENJU_SHELTER } from '../data/senju-delivery';
import { maxVitals } from '../data/stats';
import { addLog, type Campaign } from '../state/campaign';
import { geninStage } from './genin';
import { hospital } from './hospital';
import { WOODS_COMPRESS, woodsPatrolClosed } from './konoha-forest';
import { advanceLocalMission, canAdvanceLocalMission, localMissionState } from './local-missions';
import { practice } from './progression';
import { woodsSearch } from './woods-search';

export const SENJU_LOAD_COST = 5;
export const SENJU_BREATH_COST = JUTSUS[SENJU_BREATH].chakraCost;
export const SENJU_DELIVERY_REWARD = { xp: 65, ryo: 55 };
const BREATH_KEY = 'senju-entrega-respiracao';
const BRIDGE_KEY = 'senju-entrega-ponte';

export const SENJU_DELIVERY = {
  key: 'missao-senju-ate-o-abrigo',
  title: 'Remédios para o abrigo',
  offerMap: 'hospital',
  steps: [
    { id: 'carga', label: 'Busque a caixa de remédios na trilha norte da Floresta de Konoha.', map: 'bosque' },
    { id: 'ponte', label: 'Leve a caixa até uma das pontes. Use o Segundo Fôlego ali se precisar.', map: 'bosque' },
    { id: 'travessia', label: 'Cruze pela ponte escolhida e confira a caixa na outra margem.', map: 'bosque' },
    { id: 'abrigo', label: 'Deposite a caixa na mesa da ronda, a leste do abrigo.', map: 'bosque' },
    { id: 'relato', label: 'Leve o recibo da ronda a Kaede no Hospital de Konoha.', map: 'hospital' },
  ],
  eligible: (c: Campaign) => c.era === 'classico' && c.profile.clan === 'Senju'
    && geninStage(c) === 'concluida' && Object.hasOwn(c.jutsus, SENJU_BREATH),
  suspended: (c: Campaign) => woodsPatrolClosed(c) || woodsSearch(c) === 'escolta',
  reward: { ryo: SENJU_DELIVERY_REWARD.ryo, items: {} },
} as const;

export function senjuDeliveryStage(c: Campaign) {
  if (SENJU_DELIVERY.eligible(c)) return localMissionState(c, SENJU_DELIVERY);
}

export function offerSenjuDelivery(c: Campaign) {
  return c.map === 'hospital' && hospital(c).state === 'aberto' && canAdvanceLocalMission(c, SENJU_DELIVERY, undefined);
}

export function startSenjuDelivery(c: Campaign) {
  return offerSenjuDelivery(c) && advanceLocalMission(c, SENJU_DELIVERY, undefined);
}

export function senjuDeliverySpots(c: Campaign, map: MapId) {
  if (map !== 'bosque' || SENJU_DELIVERY.suspended(c)) return [];
  const stage = senjuDeliveryStage(c);
  if (stage === 'carga') return [SENJU_LOAD];
  if (stage === 'ponte') return SENJU_CROSSINGS;
  const landing = senjuDeliveryRoute(c)?.landing;
  if (stage === 'travessia' && landing) return [landing];
  if (stage === 'abrigo') return [SENJU_SHELTER];
  return [];
}

function near(c: Campaign, { x, y, r }: { x: number; y: number; r: number }) {
  return Math.hypot(c.x - x, c.y - y) < r;
}

export function takeSenjuLoad(c: Campaign) {
  if (!near(c, SENJU_LOAD) || c.stamina < SENJU_LOAD_COST || !advanceLocalMission(c, SENJU_DELIVERY, 'carga')) return false;
  c.stamina -= SENJU_LOAD_COST;
  return true;
}

export function senjuDeliveryBridge(c: Campaign, id: string) {
  if (canAdvanceLocalMission(c, SENJU_DELIVERY, 'ponte')) return SENJU_CROSSINGS.find(bridge => bridge.id === id && near(c, bridge));
}

export function senjuDeliveryBreath(c: Campaign, id: string) {
  if (!senjuDeliveryBridge(c, id) || c.flags[BREATH_KEY] === true || c.chakra < SENJU_BREATH_COST) return 0;
  return Math.max(0, Math.min(senjuBreathRecovery(c.jutsus[SENJU_BREATH]), maxVitals(c.stats).stamina - c.stamina));
}

export function breatheDuringSenjuDelivery(c: Campaign, id: string) {
  const amount = senjuDeliveryBreath(c, id);
  if (!amount) return 0;
  c.chakra -= SENJU_BREATH_COST;
  c.stamina += amount;
  c.flags[BREATH_KEY] = true;
  addLog(c, 'Usou o Segundo Fôlego para recompor o passo com a caixa de remédios.');
  return amount;
}

export function secureSenjuCrossing(c: Campaign, id: string) {
  const bridge = senjuDeliveryBridge(c, id);
  if (!bridge || c.stamina < bridge.cost || !advanceLocalMission(c, SENJU_DELIVERY, 'ponte')) return false;
  c.stamina -= bridge.cost;
  c.flags[BRIDGE_KEY] = bridge.id;
  return true;
}

export function senjuDeliveryRoute(c: Campaign) {
  return SENJU_CROSSINGS.find(bridge => bridge.id === c.flags[BRIDGE_KEY]);
}

export function finishSenjuCrossing(c: Campaign, id: string) {
  const landing = senjuDeliveryRoute(c)?.landing;
  return !!landing && landing.id === id && near(c, landing) && advanceLocalMission(c, SENJU_DELIVERY, 'travessia');
}

export function unloadSenjuRemedies(c: Campaign) {
  if (!near(c, SENJU_SHELTER) || !senjuDeliveryRoute(c) || !advanceLocalMission(c, SENJU_DELIVERY, 'abrigo')) return false;
  addLog(c, 'Deixou a caixa de remédios no abrigo e guardou o recibo da ronda.');
  return true;
}

export function finishSenjuDelivery(c: Campaign) {
  const route = senjuDeliveryRoute(c);
  if (!route || hospital(c).state !== 'aberto' || !advanceLocalMission(c, SENJU_DELIVERY, 'relato')) return;
  const fast = route.id === SENJU_CROSSINGS[0].id;
  c.xp += SENJU_DELIVERY_REWARD.xp;
  const reputation = fast ? 1 : 0;
  c.reputation += reputation;
  if (!fast) c.inventory[WOODS_COMPRESS.id] = (c.inventory[WOODS_COMPRESS.id] ?? 0) + 1;
  return { reputation, mastery: practice(c, SENJU_BREATH, 12) };
}

export function senjuDeliveryLabel(c: Campaign) {
  const stage = senjuDeliveryStage(c);
  if (stage === 'concluida') return 'Concluída · Remédios entregues à ronda';
  if (!stage) return;
  if (SENJU_DELIVERY.suspended(c)) return 'A entrega espera a guarda liberar a floresta';
  return SENJU_DELIVERY.steps.find(step => step.id === stage)?.label;
}
