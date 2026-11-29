import { addLog, type Campaign } from '../state/campaign';
import { GENIN_STAGES, geninStage } from './genin';
import { worldPhase } from './narrative';
import { CHAPTERS } from '../data/classic';
import { valleyEnding } from './valley';
import { narutoSafety } from './akatsuki';
import type { MapId } from '../data/characters';

type MissionStep<Step extends string> = { id: Step; label: string; map?: MapId };
interface LocalMission<Step extends string> {
  key: string;
  title: string;
  steps: readonly [MissionStep<Step>, ...MissionStep<Step>[]];
  eligible: (c: Campaign) => boolean;
  offerMap?: MapId;
  suspended?: (c: Campaign) => boolean;
  reward?: { ryo: number; items: Readonly<Record<string, number>> };
}

export const ICHIRAKU_MISSION = {
  key: 'missao-ichiraku',
  title: 'Um Cliente Especial',
  steps: [
    { id: 'ingredientes', label: 'Buscar a encomenda com o Sr. Gen.' },
    { id: 'cozinha', label: 'Levar os ingredientes de volta a Teuchi.' },
    { id: 'entrega', label: 'Entregar a refeição a Iruka na Academia.' },
    { id: 'relato', label: 'Contar a Teuchi que a refeição foi entregue.' },
  ],
  eligible: (c: Campaign) => {
    const stage = geninStage(c);
    return stage !== null && GENIN_STAGES.indexOf(stage) >= GENIN_STAGES.indexOf('tora-ordem');
  },
} as const satisfies LocalMission<string>;

type BridgeStep = 'conferencia' | 'mercearia' | 'entrega';
interface BridgeShipment extends LocalMission<BridgeStep> {
  briefing: string;
  reward: { ryo: number; items: Readonly<Record<string, number>> };
}

const BRIDGE_SHIPMENT_TITLE = 'A próxima remessa';
const BRIDGE_SHIPMENT_KEY = 'missao-remessa-ponte';
const VILLAGE_SUPPLIES = { id: 'mercearia', label: 'Confira a encomenda da ponte com o Sr. Gen.' } as const;
const TAZUNA_DELIVERY = { id: 'entrega', label: 'Leve o recibo da remessa a Tazuna.' } as const;

function bridgeOpen(c: Campaign) {
  const bridge = CHAPTERS.findIndex(chapter => chapter.id === 'zabuza');
  const progress = Number(c.flags['classico-capitulo']);
  return geninStage(c) === 'concluida' && c.flags['ondas-acampamento'] === true && bridge >= 0
    && ((Number.isSafeInteger(progress) && progress > bridge) || !!valleyEnding(c));
}

const COOPERATIVE_SHIPMENT: BridgeShipment = {
  key: BRIDGE_SHIPMENT_KEY,
  title: BRIDGE_SHIPMENT_TITLE,
  eligible: bridgeOpen,
  briefing: 'Os barqueiros que falaram com a equipe voltaram a usar o cais. Eles deixaram a lista assinada com o Sr. Gen. Confira com ele e traga o recibo.',
  steps: [VILLAGE_SUPPLIES, TAZUNA_DELIVERY],
  reward: { ryo: 45, items: { onigiri: 2 } },
};

const INSPECTED_SHIPMENT: BridgeShipment = {
  key: BRIDGE_SHIPMENT_KEY,
  title: BRIDGE_SHIPMENT_TITLE,
  eligible: bridgeOpen,
  briefing: 'Chegaram dois manifestos sem destinatário claro. A nossa carga vai para o cais da ponte. Confira o documento no quadro da Academia antes de procurar o Sr. Gen.',
  steps: [{ id: 'conferencia', label: 'Identifique no quadro da Academia o manifesto da remessa do cais.' }, VILLAGE_SUPPLIES, TAZUNA_DELIVERY],
  reward: { ryo: 45, items: { kunai: 2, shuriken: 1 } },
};

export function bridgeShipment(c: Campaign): BridgeShipment {
  return c.flags['classico-haku'] === 'poupado' ? COOPERATIVE_SHIPMENT : INSPECTED_SHIPMENT;
}

export const RELIEF_RESUPPLY = {
  key: 'missao-repor-posto',
  title: 'Suprimentos para o posto',
  offerMap: 'torre',
  steps: [
    { id: 'guia', label: 'Apresente a guia da Torre ao Sr. Gen na Rua da Academia.' },
    { id: 'posto', label: 'Leve a caixa de curativos ao posto de socorro.' },
    { id: 'recibo', label: 'Leve o recibo do posto a Daizen, na Torre.', map: 'torre' },
  ],
  eligible: (c: Campaign) => c.flags['classico-invasao'] === 'evacuar' || c.flags['classico-invasao'] === 'defender',
  suspended: (c: Campaign) => {
    const phase = worldPhase(c);
    return phase === 'invasao' || (phase === 'retorno' && narutoSafety(c) === 'escolta');
  },
  reward: { ryo: 60, items: {} },
} as const satisfies LocalMission<string>;

export function localMissionState<Step extends string>(c: Campaign, mission: LocalMission<Step>) {
  const status = c.flags[mission.key];
  return status === 'concluida' ? status : mission.steps.find(({ id }) => id === status)?.id;
}

export function localMissionsSuspended(c: Campaign, mission?: LocalMission<string>) {
  if (mission?.suspended) return mission.suspended(c);
  const phase = worldPhase(c);
  return phase === 'invasao' || phase === 'retorno';
}

export function canAdvanceLocalMission<Step extends string>(
  c: Campaign, mission: LocalMission<Step>, expected: Step | undefined,
) {
  const target = expected ? mission.steps.find(({ id }) => id === expected)?.map : mission.offerMap;
  return c.map === (target ?? 'rua') && !localMissionsSuspended(c, mission) && mission.eligible(c)
    && localMissionState(c, mission) === expected;
}

export function advanceLocalMission<Step extends string>(
  c: Campaign, mission: LocalMission<Step>, expected: Step | undefined,
) {
  if (!canAdvanceLocalMission(c, mission, expected)) return false;
  const next = mission.steps[mission.steps.findIndex(({ id }) => id === expected) + 1];
  c.flags[mission.key] = next?.id ?? 'concluida';
  if (!expected) addLog(c, `Missão de Konoha aceita: ${mission.title}.`);
  if (!next) {
    if (mission.reward) {
      c.ryo += mission.reward.ryo;
      for (const [id, quantity] of Object.entries(mission.reward.items)) {
        c.inventory[id] = (c.inventory[id] ?? 0) + quantity;
      }
    }
    addLog(c, `Missão de Konoha concluída: ${mission.title}.`);
  }
  return true;
}

export function ichirakuCourtesy(c: Campaign) {
  return localMissionState(c, ICHIRAKU_MISSION) === 'concluida' && !c.flags['ichiraku-cortesia-usada'];
}

export function useIchirakuCourtesy(c: Campaign) {
  if (!ichirakuCourtesy(c)) return false;
  c.flags['ichiraku-cortesia-usada'] = true;
  return true;
}
