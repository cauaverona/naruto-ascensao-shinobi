import { INVASION_SHELTER } from '../data/invasion';
import { maxVitals } from '../data/stats';
import { addLog, type Campaign } from '../state/campaign';
import { narutoSafety } from './akatsuki';
import { classicChapter } from './classic';
import { advanceLocalMission, localMissionState, RELIEF_RESUPPLY } from './local-missions';

export const RELIEF_POST = { ...INVASION_SHELTER, id: 'posto-socorro' } as const;

export function reliefPost(c: Campaign) {
  if (!RELIEF_RESUPPLY.eligible(c)) return;
  const returned = c.flags['classico-tsunade'];
  const shizune = returned === 'aliados' || returned === 'relatorio';
  const reserved = classicChapter(c)?.id === 'akatsuki' && narutoSafety(c) === 'escolta';
  const state = reserved ? 'reservado' : c.period === 2 && !shizune ? 'fechado'
    : villageCareUsed(c) ? 'atendido' : 'aberto';
  const progress = localMissionState(c, RELIEF_RESUPPLY);
  const restocked = progress === 'recibo' || progress === 'concluida';
  return { shizune, state, restocked } as const;
}

export function reliefPostLabel(post: NonNullable<ReturnType<typeof reliefPost>>) {
  if (post.state === 'reservado') return 'Atendimento reservado durante a escolta';
  if (post.state === 'fechado') return 'Fechado · Abre pela manhã';
  if (post.state === 'atendido') return 'Atendimento de hoje já usado';
  const hours = post.shizune ? 'Aberto · Shizune atende também à noite' : 'Aberto · Manhã e tarde';
  return post.restocked ? hours + ' · Estoque reforçado' : hours;
}

export function deliverReliefSupplies(c: Campaign) {
  const post = reliefPost(c);
  if (!post || post.state === 'fechado' || post.state === 'reservado') return false;
  return advanceLocalMission(c, RELIEF_RESUPPLY, 'posto');
}

export function reliefTreatment(c: Campaign) {
  const post = reliefPost(c);
  if (c.map !== 'rua' || post?.state !== 'aberto') return;
  const max = maxVitals(c.stats);
  const hpLimit = (post.shizune ? 24 : 18) + (post.restocked ? 8 : 0);
  return {
    hp: Math.max(0, Math.min(hpLimit, max.hp - c.hp)),
    chakra: post.shizune ? Math.max(0, Math.min(10, max.chakra - c.chakra)) : 0,
  };
}

export function villageCareUsed(c: Campaign) {
  return c.flags['posto-atendimento-dia'] === c.day;
}

export function recordVillageCare(c: Campaign, treatment: { hp: number; chakra: number }, log: string) {
  if (villageCareUsed(c) || treatment.hp + treatment.chakra === 0) return false;
  c.hp += treatment.hp;
  c.chakra += treatment.chakra;
  c.flags['posto-atendimento-dia'] = c.day;
  addLog(c, log);
  return true;
}

export function receiveReliefTreatment(c: Campaign) {
  const treatment = reliefTreatment(c);
  if (!treatment || !recordVillageCare(c, treatment, 'Você foi atendido no posto de socorro da Rua da Academia.')) return;
  return treatment;
}
