import { type Campaign } from '../state/campaign';
import {
  activeAssignment, assignmentPaused, GENIN_STAGES, geninStage, MISSION_OFFERS, pendingMission, reportPatrol,
  SUPPLIES, turnInSupplies, turnInTora, type MissionOffer,
} from './genin';
import { worldPhase } from './narrative';
import { valleyEnding, VALE_ENDINGS } from './valley';

export function towerAdministration(c: Campaign) {
  const phase = worldPhase(c);
  if (phase === 'invasao') return 'emergencia';
  const returned = c.flags['classico-tsunade'];
  if (returned === 'aliados' || returned === 'relatorio') return 'tsunade';
  if (phase === 'transicao' || phase === 'tsunade'
    || c.flags['classico-invasao'] === 'evacuar' || c.flags['classico-invasao'] === 'defender') return 'interino';
  return 'hiruzen';
}

export const TOWER_ADMINISTRATION_LABELS = {
  hiruzen: 'Hiruzen Sarutobi · Terceiro Hokage',
  emergencia: 'Acesso suspenso durante o alarme',
  interino: 'Administração interina',
  tsunade: 'Tsunade · Quinta Hokage',
} as const;

const TOWER_HANDOFFS = {
  'suprimentos-ordem': turnInSupplies,
  'tora-ordem': turnInTora,
  'patrulha-ordem': reportPatrol,
} satisfies Partial<Record<MissionOffer, (c: Campaign) => boolean>>;

export function towerReportReady(c: Campaign, offer: MissionOffer) {
  return Object.hasOwn(TOWER_HANDOFFS, offer) && geninStage(c) === MISSION_OFFERS[offer].report && !assignmentPaused(c);
}

export function fileTowerAssignmentReport(c: Campaign, offer: MissionOffer) {
  if (c.map !== 'torre' || towerAdministration(c) === 'emergencia' || !towerReportReady(c, offer)) return false;
  return TOWER_HANDOFFS[offer as keyof typeof TOWER_HANDOFFS](c);
}

export function towerMissionDesk(c: Campaign) {
  if (towerAdministration(c) === 'emergencia') return { kind: 'emergencia' } as const;
  const offer = pendingMission(c);
  if (offer) return { kind: 'oferta', offer, mission: MISSION_OFFERS[offer] } as const;
  const assignment = activeAssignment(c);
  if (assignment) return {
    kind: 'ativa', assignment, paused: assignmentPaused(c), reportReady: towerReportReady(c, assignment.offer),
  } as const;
  const stage = geninStage(c);
  if (stage === 'encontro' || stage === 'sinos') return { kind: 'equipe' } as const;
  if (stage === 'ondas') return { kind: 'escolta' } as const;
  return { kind: c.rank === 'Estudante da Academia' ? 'academia' : 'sem-ordem' } as const;
}

interface FieldReport { id: string; title: string; day?: number; detail: string }
const RANK_D_REPORTS = [
  { id: 'suprimentos-ordem', detail: 'As três caixas foram conferidas e devolvidas à Academia.' },
  { id: 'tora-ordem', detail: 'A equipe encontrou Tora e devolveu o gato à cliente.' },
  { id: 'selo-ordem', detail: 'A equipe descobriu o destino da encomenda e corrigiu o registro.' },
  { id: 'patrulha-ordem', detail: 'Os postos foram verificados. Maki confirmou o exercício da equipe.' },
] as const;

export function towerFieldArchive(c: Campaign): FieldReport[] {
  const stage = geninStage(c);
  const index = stage ? GENIN_STAGES.indexOf(stage) : -1;
  const oldProof = {
    'suprimentos-ordem': SUPPLIES.every(({ id }) => c.flags[id] === true),
    'tora-ordem': c.flags['tora-rastro'] === true,
    'selo-ordem': typeof c.flags['selo-destino'] === 'string',
    'patrulha-ordem': c.flags['patrulha-concluida'] === true,
  };
  const reports: FieldReport[] = [];
  for (const { id, detail } of RANK_D_REPORTS) {
    const mission = MISSION_OFFERS[id];
    const dayFlag = c.flags[`relato-rank-d:${id}`];
    const day = typeof dayFlag === 'number' && Number.isSafeInteger(dayFlag) && dayFlag >= 1 && dayFlag <= c.day
      ? dayFlag : c.log.find(({ text }) => text.startsWith(`Missão D concluída: ${mission.name} (`))?.day;
    if (day || (oldProof[id] && index >= GENIN_STAGES.indexOf(mission.next))) {
      reports.push({ id, title: mission.name, day, detail });
    }
  }
  const evacuation = c.flags['classico-invasao'];
  if (evacuation === 'evacuar' || evacuation === 'defender') {
    reports.push({
      id: 'evacuacao', title: 'Relatório da evacuação',
      detail: evacuation === 'evacuar'
        ? 'Os dois grupos chegaram ao abrigo pelos becos laterais. A guarda registrou a passagem para futuras retiradas.'
        : 'A equipe abriu o corredor central e levou os dois grupos ao abrigo. A guarda registrou os pontos que precisaram de cobertura.',
    });
  }
  const ending = valleyEnding(c);
  if (ending && c.flags['vale-relato-entregue'] === true) {
    reports.push({ id: 'vale', title: 'Relato da equipe de resgate', detail: `${VALE_ENDINGS[ending]}. Cópia do relato entregue a Iruka na Academia.` });
  }
  return reports;
}
