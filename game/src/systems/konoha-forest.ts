import { WOODS_HERBS, WOODS_NAME, type WoodsHerb } from '../data/konoha-forest';
import { maxVitals } from '../data/stats';
import { addLog, type Campaign } from '../state/campaign';
import { narutoSafety } from './akatsuki';
import { firstCare, hospital } from './hospital';
import { worldPhase } from './narrative';

export const HERB_MISSION = 'O canteiro depois da chuva';
export const WOODS_COMPRESS = { id: 'compressa-kaede', name: 'Compressa de Kaede', hp: 18 };
const MISSION_KEY = 'hospital-canteiro';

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