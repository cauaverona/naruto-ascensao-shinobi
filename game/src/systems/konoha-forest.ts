import { RESIN_SITES, SUPPLY_CACHE, SUPPLY_MARK, WOODS_HERBS, WOODS_NAME, type WoodsHerb, type WoodsSupplySpot } from '../data/konoha-forest';
import { maxVitals } from '../data/stats';
import { addLog, type Campaign } from '../state/campaign';
import { narutoSafety } from './akatsuki';
import { firstCare, hospital } from './hospital';
import { worldPhase } from './narrative';

export const HERB_MISSION = 'O canteiro depois da chuva';
export const WOODS_COMPRESS = { id: 'compressa-kaede', name: 'Compressa de Kaede', hp: 18 };
export const WOODS_SUPPLY_TITLE = 'A reserva da patrulha';
export const WOODS_RESIN = { id: 'resina-de-cedro', name: 'Resina de cedro', perCompress: 2 };
export const WOODS_SUPPLY_XP = 35;
const MISSION_KEY = 'hospital-canteiro';
const SUPPLY_KEY = 'bosque-reserva';

export function woodsPatrolClosed(c: Campaign) {
  const phase = worldPhase(c);
  return phase === 'invasao' || (phase === 'retorno' && narutoSafety(c) === 'escolta');
}

export function pendingHerbs(c: Campaign) {
  return WOODS_HERBS.filter(herb => c.flags[herb.id] !== true);
}

export function herbMission(c: Campaign) {
  const stage = c.flags[MISSION_KEY];
  if (stage === 'concluida') return stage;
  if (stage === 'coleta') return pendingHerbs(c).length ? stage : 'entrega';
}

export function canStartHerbMission(c: Campaign) {
  return c.map === 'hospital' && hospital(c).state === 'aberto' && firstCare(c) === 'concluida' && !herbMission(c);
}

export function startHerbMission(c: Campaign) {
  if (!canStartHerbMission(c)) return false;
  c.flags[MISSION_KEY] = 'coleta';
  addLog(c, `Missão de Konoha aceita: ${HERB_MISSION}.`);
  return true;
}

export function gatherWoodsHerb(c: Campaign, id: WoodsHerb) {
  if (c.map !== 'bosque' || woodsPatrolClosed(c) || herbMission(c) !== 'coleta'
    || !pendingHerbs(c).some(herb => herb.id === id)) return false;
  c.flags[id] = true;
  return true;
}

export function finishHerbMission(c: Campaign) {
  if (c.map !== 'hospital' || hospital(c).state !== 'aberto' || herbMission(c) !== 'entrega') return false;
  c.flags[MISSION_KEY] = 'concluida';
  c.xp += 55;
  c.ryo += 40;
  c.inventory[WOODS_COMPRESS.id] = (c.inventory[WOODS_COMPRESS.id] ?? 0) + 2;
  addLog(c, `Missão de Konoha concluída: ${HERB_MISSION} (+55 XP e +40 ryō).`);
  return true;
}

export function herbMissionLabel(c: Campaign) {
  const stage = herbMission(c);
  if (stage === 'concluida') return 'Concluída';
  if (!stage) return;
  if (woodsPatrolClosed(c)) return 'Aguardando a reabertura da trilha';
  return stage === 'coleta' ? `${WOODS_NAME} · ${WOODS_HERBS.length - pendingHerbs(c).length}/${WOODS_HERBS.length} amostras`
    : hospital(c).state === 'fechado' ? 'Entregue as amostras quando o Hospital abrir'
      : 'Leve as duas amostras a Kaede no Hospital';
}

export function useWoodsCompress(c: Campaign) {
  if ((c.inventory[WOODS_COMPRESS.id] ?? 0) < 1) return 0;
  const recovered = Math.max(0, Math.min(WOODS_COMPRESS.hp, maxVitals(c.stats).hp - c.hp));
  if (!recovered) return 0;
  c.inventory[WOODS_COMPRESS.id]--;
  c.hp += recovered;
  return recovered;
}

export function woodsSupply(c: Campaign) {
  const stage = c.flags[SUPPLY_KEY];
  if (stage === 'busca' || stage === 'relato' || stage === 'concluida') return stage;
}

export function woodsSupplySpots(c: Campaign): readonly WoodsSupplySpot[] {
  if (c.map !== 'bosque' || woodsPatrolClosed(c) || herbMission(c) !== 'concluida') return [];
  switch (woodsSupply(c)) {
    case undefined: return [SUPPLY_MARK];
    case 'busca': return [SUPPLY_MARK, SUPPLY_CACHE];
    case 'relato': return [];
    case 'concluida': return RESIN_SITES.filter(site => c.flags[site.id] !== c.day);
  }
}

export function inspectWoodsSupply(c: Campaign, id: string) {
  const spot = woodsSupplySpots(c).find(site => site.id === id && Math.hypot(c.x - site.x, c.y - site.y) < site.r);
  if (!spot) return false;
  if (spot.kind === 'marca') {
    if (woodsSupply(c)) return true;
    c.flags[SUPPLY_KEY] = 'busca';
    addLog(c, 'As marcas da ronda indicam uma antiga reserva na Floresta de Konoha.');
  } else if (spot.kind === 'caixa') {
    c.flags[SUPPLY_KEY] = 'relato';
    addLog(c, 'Encontrou a ficha da reserva. Kaede pode identificar os pontos de coleta.');
  } else {
    c.flags[spot.id] = c.day;
    c.inventory[WOODS_RESIN.id] = (c.inventory[WOODS_RESIN.id] ?? 0) + 1;
  }
  return true;
}

export function deliverWoodsSupply(c: Campaign) {
  if (c.map !== 'hospital' || hospital(c).state !== 'aberto' || woodsSupply(c) !== 'relato') return false;
  c.flags[SUPPLY_KEY] = 'concluida';
  c.xp += WOODS_SUPPLY_XP;
  c.inventory[WOODS_COMPRESS.id] = (c.inventory[WOODS_COMPRESS.id] ?? 0) + 1;
  addLog(c, 'Kaede registrou a ficha da patrulha e reabriu a coleta de resina.');
  return true;
}

export function exchangeWoodsResin(c: Campaign) {
  const stock = c.inventory[WOODS_RESIN.id] ?? 0;
  if (c.map !== 'hospital' || hospital(c).state !== 'aberto' || woodsSupply(c) !== 'concluida'
    || stock < WOODS_RESIN.perCompress) return false;
  c.inventory[WOODS_RESIN.id] = stock - WOODS_RESIN.perCompress;
  c.inventory[WOODS_COMPRESS.id] = (c.inventory[WOODS_COMPRESS.id] ?? 0) + 1;
  return true;
}

export function woodsSupplyLabel(c: Campaign) {
  const stage = woodsSupply(c);
  if (!stage) return;
  if (stage === 'concluida') return 'Reserva registrada · Kaede troca resina por compressas';
  if (woodsPatrolClosed(c)) return 'Aguarde a reabertura da trilha';
  return stage === 'busca' ? 'Siga além do abrigo. Procure a caixa com dois entalhes junto à última curva.'
    : 'Mostre a ficha da reserva a Kaede na recepção do Hospital';
}
