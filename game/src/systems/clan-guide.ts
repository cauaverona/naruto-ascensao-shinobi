import { CHARACTERS, type MapId, type Period } from '../data/characters';
import { ABURAME_GARDEN_DESK, ABURAME_GARDEN_DOOR, ABURAME_GARDEN_MAP, ABURAME_GARDEN_NAME } from '../data/aburame-garden';
import { AKIMICHI_LOADS, AKIMICHI_PATIO_DOOR, AKIMICHI_PATIO_MAP, AKIMICHI_PATIO_NAME, AKIMICHI_PAVILION, AKIMICHI_PAVILION_TITLE } from '../data/akimichi-pavilion';
import { YUKI_ROOM_BOOK, YUKI_ROOM_DOOR, YUKI_ROOM_MAP, YUKI_ROOM_NAME } from '../data/yuki-room';
import { YUKI_ROOM_TITLE, yukiRoomDone, yukiRoomOpen, yukiRoomTrial, yukiRoomUnlocked } from './yuki-room';
import { CHINOIKE_LEDGER } from '../data/chinoike-seal';
import { CHINOIKE_ROOM_BOOK, CHINOIKE_ROOM_DOOR, CHINOIKE_ROOM_MAP, CHINOIKE_ROOM_NAME } from '../data/chinoike-room';
import { CHINOIKE_ROOM_TITLE, chinoikeRoomDone, chinoikeRoomOpen, chinoikeRoomTrial, chinoikeRoomUnlocked } from './chinoike-room';
import { HOSPITAL_DESK } from '../data/hospital';
import { TOWER_DESK, TOWER_RECEPTION } from '../data/hokage-tower';
import { HYUGA_DOJO_TARGET } from '../data/hyuga-dojo';
import { HYUGA_FLOOR_MARKS, HYUGA_HOST } from '../data/hyuga-residence';
import { INUZUKA_SCENT_BOARD, INUZUKA_SCENT_STATIONS, INUZUKA_YARD_DOOR, INUZUKA_YARD_MAP, INUZUKA_YARD_NAME } from '../data/inuzuka-yard';
import { WOODS_EXIT } from '../data/konoha-forest';
import { NARA_GROUNDS_TITLE, NARA_TRAILS, NARA_WARDEN } from '../data/nara-grounds';
import { UCHIHA_CLUES } from '../data/uchiha-legacy';
import { UCHIHA_COURT_DESK, UCHIHA_COURT_DOOR, UCHIHA_COURT_MAP, UCHIHA_COURT_NAME } from '../data/uchiha-courtyard';
import { SEAL_ROOM_DOOR, SEAL_ROOM_INDEX, SEAL_ROOM_MAP, SEAL_ROOM_MODES, SEAL_ROOM_NAME } from '../data/uzumaki-room';
import { SENJU_ANNEX_DOOR, SENJU_ANNEX_MAP, SENJU_ANNEX_NAME, SENJU_ANNEX_PACK, SENJU_ANNEX_REGISTER, SENJU_ANNEX_REQUESTS, SENJU_ANNEX_SHELVES } from '../data/senju-annex';
import { SARUTOBI_POST_BOOK, SARUTOBI_POST_DOOR, SARUTOBI_POST_MAP, SARUTOBI_POST_NAME } from '../data/sarutobi-post';
import { WOODS_SEARCH_TITLE } from '../data/woods-search';
import { BOUQUETS, YAMANAKA_SHOP, YAMANAKA_TABLE } from '../data/yamanaka-shop';
import type { Campaign } from '../state/campaign';
import { ABURAME_SCOUT } from './aburame-scout';
import {
  ABURAME_GARDEN_TITLE, ABURAME_GARDEN_TRUST, aburameGardenAccess, aburameGardenDone, aburameGardenKnown,
  aburameGardenOpen, aburameGardenTrial, aburameGardenWind,
} from './aburame-garden';
import { AKIMICHI_DRILL_TITLE, akimichiRollLesson } from './akimichi-roll';
import {
  AKIMICHI_CARGO_TITLE, AKIMICHI_PAVILION_TRUST, akimichiCargo, akimichiPavilionDone, akimichiPavilionInvitation,
  akimichiPavilionKnown, akimichiPavilionOpen,
} from './akimichi-pavilion';
import { AKIMICHI_TRAIL, akimichiTrailSpots } from './akimichi-trail';
import { clanLesson } from './clan-training';
import { CHINOIKE_EXPEDITION } from './chinoike-seal';
import { taijutsuMentorship } from './field-mentoring';
import { FUMA_FIELD } from './fuma-return';
import { FUMA_POST_DOOR, FUMA_POST_MAP, FUMA_POST_NAME, FUMA_POST_RACK } from '../data/fuma-post';
import { FUMA_POST_TITLE, FUMA_POST_TRUST, fumaPostAccess, fumaPostDone,
  fumaPostInstructor, fumaPostTrial, fumaPostUnlocked } from './fuma-post';
import { geninStage, missionDeferred } from './genin';
import { byakuganLesson, ocularTrial, yukiGuardTrial, yukiTrial } from './heritage';
import { hospital } from './hospital';
import { towerMissionDesk } from './hokage-tower';
import { dojoPracticeUsed, hyugaDojoOpen, kaitenLesson } from './hyuga-dojo';
import { HYUGA_PATROL, hyugaPalmsTrial } from './hyuga-patrol';
import { HYUGA_INVITATION_TRUST, hyugaFloorPracticeUsed, hyugaResidenceAccess } from './hyuga-residence';
import { INUZUKA_PATROL } from './inuzuka-patrol';
import {
  INUZUKA_REFERENCE_SCENT, INUZUKA_SCENT_TITLE, INUZUKA_YARD_TRUST, inuzukaScentActive, inuzukaScentClue, inuzukaScentNotes,
  inuzukaYardAccess, inuzukaYardDone, inuzukaYardKnown, inuzukaYardOpen,
} from './inuzuka-yard';
import { KAGUYA_BRACE } from '../data/kaguya-brace';
import { KAGUYA_DRILL_DOOR, KAGUYA_DRILL_MAP, KAGUYA_DRILL_NAME, KAGUYA_DRILL_RACK } from '../data/kaguya-drill';
import { KAGUYA_RESCUE, kaguyaPartsMissing, kaguyaPartsPlan } from './kaguya-brace';
import { KAGUYA_DRILL_TITLE, kaguyaDrillAdvanced, kaguyaDrillDone, kaguyaDrillProgress, kaguyaDrillUnlocked, kaguyaRoomOpen } from './kaguya-drill';
import { KURAMA_ROOM_BOOK, KURAMA_ROOM_DOOR, KURAMA_ROOM_MAP } from '../data/kurama-room';
import { KURAMA_ECHO } from './kurama-echo';
import { KURAMA_ROOM_TITLE, kuramaRoomDone, kuramaRoomKurenai, kuramaRoomOpen, kuramaRoomTrial, kuramaRoomUnlocked } from './kurama-room';
import { localMissionState } from './local-missions';
import { NARA_CROSSING } from './nara-crossing';
import {
  NARA_GROUNDS, NARA_GROUNDS_TRUST, naraGroundsAccess, naraGroundsDiscovered, naraGroundsLabel,
  naraGroundsOpen, naraGroundsStage, naraTrailReads,
} from './nara-grounds';
import { npcAgenda } from './npc-agenda';
import { SARUTOBI_SIGNAL } from './sarutobi-signal';
import { SARUTOBI_POST_TITLE, sarutobiPostAdvanced, sarutobiPostDone, sarutobiPostKnown, sarutobiPostOpen, sarutobiPostTrial } from './sarutobi-post';
import { SENJU_DELIVERY } from './senju-delivery';
import { SENJU_ANNEX_TITLE, senjuAnnexDone, senjuAnnexKnown, senjuAnnexOpen, senjuAnnexReserve, senjuAnnexTrial } from './senju-annex';
import { UCHIHA_RECORD, uchihaRecordNotes, watchfireTrial } from './uchiha-legacy';
import {
  UCHIHA_LANTERN_TITLE, uchihaCourtyardKnown, uchihaCourtyardOpen, uchihaCourtyardRecord, uchihaLanternDone, uchihaLanternTrial,
} from './uchiha-courtyard';
import { UZUMAKI_ARCHIVE } from './uzumaki-archive';
import { sealRoomBrief, sealRoomDone, sealRoomKnown, sealRoomRestoration, sealRoomTrial, sealRoomUnlocked } from './uzumaki-room';
import { CISTERN_FLOW_RACK } from '../data/cistern-flow';
import { CISTERN_MOUTH, CISTERN_NAME } from '../data/woods-cistern';
import { CISTERN_FLOW_TITLE, cisternFlowAdvanced, cisternFlowDone, cisternFlowTrial, cisternFlowUnlocked } from './cistern-flow';
import { HOZUKI_CISTERN } from './woods-cistern';
import { woodsPatrolClosed } from './konoha-forest';
import { woodsSearch, woodsSearchAvailable, woodsSearchLabel, woodsSearchSpots } from './woods-search';
import { YAMANAKA_SIGNAL } from './yamanaka-signal';
import {
  FLOWER_MISSION_TITLE, FLOWER_TRUST, flowerOrder, flowerRecipientReady, flowerShopInvitation, flowerShopKnown, flowerShopReady,
  flowerShopStage, inoAtFlowerShop,
} from './yamanaka-shop';
import { YUKI_SURVEY } from './yuki-gauge';

export interface ClanGuideTarget {
  map: MapId;
  label: string;
  spotId?: string;
  spot?: { id: string; x: number; y: number; label: string };
}

export interface ClanGuide {
  title: string;
  status: string;
  detail: string;
  active?: boolean;
  target?: ClanGuideTarget;
}

interface GuidedMission {
  key: string;
  title: string;
  offerMap: MapId;
  steps: readonly [{ id: string; label: string; map: MapId }, ...{ id: string; label: string; map: MapId }[]];
  eligible(c: Campaign): boolean;
  suspended(c: Campaign): boolean;
}

const MISSIONS: Partial<Record<string, { mission: GuidedMission; coach: string; period?: Period }>> = {
  Uchiha: { mission: UCHIHA_RECORD, coach: 'aki' },
  Hyūga: { mission: HYUGA_PATROL, coach: 'hinata', period: 1 },
  Uzumaki: { mission: UZUMAKI_ARCHIVE, coach: 'aki' },
  Senju: { mission: SENJU_DELIVERY, coach: 'kaede' },
  Nara: { mission: NARA_CROSSING, coach: 'shikamaru', period: 1 },
  Yamanaka: { mission: YAMANAKA_SIGNAL, coach: 'ino', period: 1 },
  Aburame: { mission: ABURAME_SCOUT, coach: 'shino', period: 1 },
  Akimichi: { mission: AKIMICHI_TRAIL, coach: 'choji', period: 1 },
  Inuzuka: { mission: INUZUKA_PATROL, coach: 'kiba', period: 1 },
  Sarutobi: { mission: SARUTOBI_SIGNAL, coach: 'asuma', period: 1 },
  Kaguya: { mission: KAGUYA_RESCUE, coach: 'kaede' },
  Kurama: { mission: KURAMA_ECHO, coach: 'kurenai', period: 1 },
  Fūma: { mission: FUMA_FIELD, coach: 'tenten', period: 1 },
  Chinoike: { mission: CHINOIKE_EXPEDITION, coach: 'aki' },
  Yuki: { mission: YUKI_SURVEY, coach: 'caderno-yuki' },
  Hōzuki: { mission: HOZUKI_CISTERN, coach: 'aki' },
};

const ACADEMY = 'Termine a Academia e passe no exame Genin para abrir sua trilha.';
const TEAM = 'Conclua a formação e as primeiras tarefas do Time Genin para abrir as próximas atividades do clã.';
const WAIT = 'Avance na campanha. O próximo passo da sua linhagem ainda não foi revelado.';
const MEDITATION = { map: 'campo', label: 'Campo de Treino', spotId: 'meditacao' } as const;
const JUTSU_POST = { map: 'campo', label: 'Campo de Treino', spotId: 'selos' } as const;

function trainAt(c: Campaign, title: string, coach: string, map: MapId, missing: readonly string[], period: Period = 1) {
  const place = contactAt(c, coach, map, period);
  return {
    ...place, title,
    status: missing.length ? 'Requisitos de treino' : place.status ?? 'Treino de clã',
    detail: missing.length ? `${place.detail} Antes da prova, melhore ${missing.join(' · ')}.` : place.detail,
  };
}

function contactAt(c: Campaign, coach: string, map: MapId, period?: Period): Pick<ClanGuide, 'target' | 'detail'> & { status?: string } {
  const when = period === 0 ? ' pela manhã' : period === 1 ? ' à tarde' : '';
  if (coach === 'caderno-yuki') return {
    detail: 'Examine o caderno da família Yuki na Pedra de meditação do Campo de Treino.',
    target: MEDITATION,
  };
  if (coach === 'aki') return {
    detail: `Fale com Aki na recepção da Torre do Hokage${when}.`, target: { map, label: 'Torre do Hokage', spot: TOWER_RECEPTION },
  };
  if (coach === 'kaede') return {
    detail: period === undefined && hospital(c).state === 'fechado'
      ? 'O Hospital está fechado agora. Fale com Kaede na recepção pela manhã ou à tarde.'
      : `Fale com Kaede na recepção do Hospital de Konoha${when}.`,
    target: { map, label: 'Hospital de Konoha', spot: HOSPITAL_DESK },
    ...(hospital(c).state === 'fechado' && period === undefined ? { status: 'Aguarde o plantão' } : {}),
  };
  const name = CHARACTERS[coach].name;
  const appointment = npcAgenda(c, false, period ?? c.period, map).find(npc => npc.id === coach);
  if (map === 'dojo-hyuga' && appointment?.map !== map) return {
    detail: 'Neji está fora do dojô. Procure-o pela manhã quando a equipe voltar à rotina.',
    status: 'Aguarde o mentor',
  };
  if (map === 'dojo-hyuga') return {
    detail: `Procure Neji no alvo de precisão do Dojô Hyūga${when}. A entrada fica a leste da Torre do Hokage.`,
    target: { map, label: 'Dojô Hyūga', spot: HYUGA_DOJO_TARGET },
  };
  if (map === 'campo' && coach === 'tenten' && appointment?.map === 'bosque') return {
    detail: 'Hoje, fale com Tenten à tarde na clareira da Floresta de Konoha.',
    target: { map: 'bosque', label: 'Floresta de Konoha', spot: { ...appointment, label: name } },
  };
  const label = 'Campo de Treino';
  if (appointment?.map !== map && map === 'campo') return {
    detail: `${name} está fora do Campo de Treino nesta etapa. Procure o Campo${when} quando a equipe voltar à rotina.`,
    status: 'Aguarde o mentor',
  };
  return {
    detail: `Fale com ${name} no ${label}${when}.`,
    target: { map, label, spot: appointment?.map === map ? { ...appointment, label: name } : undefined },
  };
}

function activeTarget(c: Campaign, mission: GuidedMission, stage: string, coach: string, period?: Period): ClanGuideTarget | undefined {
  if (mission.suspended(c)) return;
  const map = mission.steps.find(step => step.id === stage)?.map;
  if (stage === 'relato' || stage === 'registro') return contactAt(c, coach, mission.offerMap, period).target;
  if (mission === AKIMICHI_TRAIL) {
    const spot = akimichiTrailSpots(c, 'bosque').at(-1);
    if (spot) return { map: 'bosque', label: 'Floresta de Konoha', spot };
  }
  if (mission === KAGUYA_RESCUE && stage === 'reparo') {
    const spot = (kaguyaPartsPlan(c) ? kaguyaPartsMissing(c)[0] : undefined) ?? KAGUYA_BRACE;
    return { map: 'bosque', label: 'Floresta de Konoha', spot };
  }
  if (mission === CHINOIKE_EXPEDITION && stage === 'livro') {
    return { map: 'torre', label: 'Torre do Hokage', spot: CHINOIKE_LEDGER };
  }
  if (mission === UCHIHA_RECORD && stage === 'pistas') {
    const next = UCHIHA_CLUES.find(clue => !uchihaRecordNotes(c).includes(clue));
    if (!next) return contactAt(c, coach, 'torre').target;
    return { map: next.map, label: next.map === 'bosque' ? 'Floresta de Konoha' : 'Rua da Academia', spot: next };
  }
  if (map === 'cisterna') return c.seen.includes('cisterna')
    ? { map, label: CISTERN_NAME }
    : { map: 'bosque', label: 'Entrada da cisterna', spot: CISTERN_MOUTH };
  if (map === 'bosque') return { map, label: 'Floresta de Konoha' };
}

function fieldGuide(c: Campaign): ClanGuide | undefined {
  const source = MISSIONS[c.profile.clan];
  if (!source) return;
  const { mission, coach, period } = source;
  if (!mission.eligible(c)) return;
  const stage = localMissionState(c, mission);
  if (stage === 'concluida') return;
  const title = mission.title;
  if (stage) return {
    title, active: true, status: mission.suspended(c) ? 'Pausada' : 'Em andamento', detail: '',
    target: activeTarget(c, mission, stage, coach, period),
  };
  if (mission.suspended(c)) return { title, status: 'Pausada', detail: 'Aguarde a situação em Konoha se estabilizar.' };
  const contact = contactAt(c, coach, mission.offerMap, period);
  return { ...contact, title, status: contact.status ?? (period === 1 && c.period !== 1 ? 'Disponível à tarde' : 'Missão disponível') };
}

function atFieldSpot(title: string, detail: string, spot: typeof MEDITATION | typeof JUTSU_POST, blocked = false): ClanGuide {
  return { title, status: blocked ? 'Requisitos de treino' : 'Treino de clã', detail, target: spot };
}

export function taijutsuGuide(c: Campaign): ClanGuide | undefined {
  const training = taijutsuMentorship(c);
  if (!training) return;
  const contact = contactAt(c, training.coach, 'campo', 1);
  const missing = training.missing;
  const requirement = missing.length ? ` Requisito: ${missing.join(' · ')}.` : '';
  const exhausted = c.period === 1 && c.actions === 0;
  return {
    ...contact, title: training.title,
    detail: contact.detail + requirement + (exhausted ? ' Volte quando tiver uma ação de treino.' : ''),
    status: contact.status ?? (missing.length ? 'Preparação' : exhausted ? 'Sem ações de treino'
      : c.period === 1 ? 'Treino opcional' : 'Treino à tarde'),
  };
}

function villageMissionGuide(c: Campaign): ClanGuide {
  const desk = towerMissionDesk(c);
  const tower = { map: 'torre', label: 'Torre do Hokage', spot: TOWER_DESK } as const;
  if (desk.kind === 'emergencia') return {
    title: 'Missões de Konoha', status: 'Torre fechada', detail: 'Retome as ordens da vila depois do alarme.',
  };
  if (desk.kind === 'oferta') return {
    title: desk.mission.name, status: missionDeferred(c) ? 'Ordem adiada' : 'Missão Rank D disponível',
    detail: `Fale com Daizen no balcão da Torre. A entrega rende ${desk.mission.reward} ryō.`, target: tower,
  };
  if (desk.kind === 'ativa') {
    const { mission, objectives } = desk.assignment;
    return {
      title: mission.name, status: desk.paused ? 'Ordem pausada' : 'Missão em andamento',
      detail: desk.paused ? 'Fale com Daizen no balcão da Torre quando quiser retomar.'
        : desk.reportReady ? 'Daizen pode registrar a entrega no balcão da Torre.'
          : desk.assignment.ready && !mission.report ? 'Leve as pistas ao seu sensei para conferir o destino da encomenda.'
            : `${objectives.filter(({ done }) => done).length}/${objectives.length} objetivos concluídos. Veja a lista da equipe abaixo no Diário.`,
      target: desk.paused || desk.reportReady ? tower : undefined,
    };
  }
  const search = woodsSearch(c);
  const reception = { ...tower, spot: TOWER_RECEPTION };
  if (search && search !== 'concluida') {
    let target: ClanGuideTarget | undefined;
    if (!woodsPatrolClosed(c)) {
      const spot = search === 'escolta'
        ? { id: 'iori-saida-oeste', x: WOODS_EXIT.x + WOODS_EXIT.w, y: WOODS_EXIT.y + WOODS_EXIT.h / 2, label: 'Saída para o Campo de Treino' }
        : woodsSearchSpots(c).at(-1);
      target = search === 'relato' ? reception : { map: 'bosque', label: 'Floresta de Konoha', spot };
    }
    return {
      title: WOODS_SEARCH_TITLE, status: target ? 'Missão em andamento' : 'Missão pausada',
      detail: woodsSearchLabel(c) ?? '', target,
    };
  }
  if (woodsSearchAvailable(c)) return {
    title: WOODS_SEARCH_TITLE, status: 'Missão opcional disponível',
    detail: 'Pergunte pela ordem da patrulha a Aki na recepção da Torre.', target: reception,
  };
  if (geninStage(c) !== 'concluida') return {
    title: 'Próximo passo', status: 'Formação Genin',
    detail: 'Conclua a formação do Time Genin para ampliar as missões da vila.',
  };
  return {
    title: 'Missões de Konoha', status: 'Balcão de missões',
    detail: 'Consulte Daizen no balcão da Torre do Hokage para saber sobre as ordens e os relatórios da sua equipe.', target: tower,
  };
}

export function residenceGuide(c: Campaign): ClanGuide | undefined {
  if (c.profile.clan !== 'Hyūga' && !c.seen.includes('dojo-hyuga')) return;
  const access = hyugaResidenceAccess(c);
  if (access === 'fechado') return;
  const visitor = access === 'visitante';
  const practiced = hyugaFloorPracticeUsed(c);
  return {
    title: 'Residência Hyūga',
    status: visitor ? 'Varanda aberta' : practiced ? 'Treino de hoje concluído' : c.period === 2 ? 'Treino diurno' : 'Treino opcional',
    detail: visitor
      ? `Fale com Sayo na varanda leste do dojô. A sala recebe convidados com ${HYUGA_INVITATION_TRUST} de confiança com Hinata ou Neji.`
      : practiced ? 'A sala permanece aberta. A próxima sequência de passos estará disponível amanhã.'
        : 'Examine as faixas no assoalho da sala leste do dojô pela manhã ou à tarde para praticar com Sayo.',
    target: { map: 'dojo-hyuga', label: 'Residência Hyūga', spot: visitor ? HYUGA_HOST : HYUGA_FLOOR_MARKS },
  };
}

export function naraGroundsGuide(c: Campaign): ClanGuide | undefined {
  const stage = naraGroundsStage(c);
  if (stage === 'concluida' || (!stage && (!naraGroundsOpen(c) || (c.profile.clan !== 'Nara' && !naraGroundsDiscovered(c))))) return;
  if (stage && NARA_GROUNDS.suspended(c)) {
    return { title: NARA_GROUNDS.title, status: 'Pausada', detail: 'Aguarde a patrulha liberar a trilha.' };
  }
  const visitor = naraGroundsAccess(c) === 'visitante' && !stage;
  const observed = naraTrailReads(c);
  const next = Object.entries(NARA_TRAILS).find(([route]) => !observed.some(read => read === route))?.[1];
  const spot = stage === 'pistas' ? next : stage === 'rota' ? undefined : NARA_WARDEN;
  return {
    title: stage ? NARA_GROUNDS.title : NARA_GROUNDS_TITLE,
    status: stage ? 'Em andamento' : visitor ? 'Visita' : c.period === 2 ? 'Disponível de dia' : 'Missão opcional',
    detail: naraGroundsLabel(c) ?? (visitor
      ? `Ren apresenta o bosque a visitantes. A ronda exige ${NARA_GROUNDS_TRUST} de confiança com Shikamaru.`
      : 'Fale com Ren na clareira da Floresta de Konoha, de manhã ou à tarde.'),
    target: { map: 'bosque', label: NARA_GROUNDS_TITLE, spot },
  };
}

export function flowerShopGuide(c: Campaign): ClanGuide | undefined {
  const stage = flowerShopStage(c), order = flowerOrder(c);
  if (!flowerShopReady(c) || stage === 'concluida'
    || (!stage && c.profile.clan !== 'Yamanaka' && !flowerShopKnown(c))) return;
  if (woodsPatrolClosed(c)) return {
    title: FLOWER_MISSION_TITLE, status: 'Pausada', detail: 'Aguarde a guarda reabrir os serviços da vila.',
  };
  const shop = { map: 'rua', label: 'Floricultura Yamanaka', spot: YAMANAKA_SHOP } as const;
  if (stage === 'preparo' && order) return {
    title: FLOWER_MISSION_TITLE, status: c.period === 2 ? 'Bancada fechada' : 'Prepare o arranjo',
    detail: c.period === 2 ? 'O pedido está guardado. Prepare o arranjo pela manhã ou à tarde.' : BOUQUETS[order].request,
    target: { ...shop, spot: YAMANAKA_TABLE },
  };
  if (stage === 'entrega' && order) {
    const { map, recipient, spot } = BOUQUETS[order];
    const ready = flowerRecipientReady(c, order);
    return {
      title: FLOWER_MISSION_TITLE, status: ready ? 'Arranjo pronto' : 'Destino fechado',
      detail: ready ? `Leve o arranjo ao ${recipient}.` : `O arranjo está guardado. Volte quando o ${recipient} estiver aberto.`,
      target: { map, label: order === 'memorial' ? 'Campo de Treino' : recipient, spot },
    };
  }
  const invited = flowerShopInvitation(c);
  if (invited && c.period === 0 && !inoAtFlowerShop(c)) return {
    title: 'Floricultura Yamanaka', status: 'Ino está ausente', target: shop,
    detail: 'Volte pela manhã quando Ino estiver atendendo na loja.',
  };
  const detail = invited
    ? 'Fale com Ino na loja, a leste da praça, pela manhã quando ela estiver na vila.'
    : `A loja recebe visitas. Para preparar encomendas, ganhe ${FLOWER_TRUST} de confiança com Ino.`;
  return {
    title: 'Floricultura Yamanaka', status: invited ? inoAtFlowerShop(c) ? 'Missão opcional' : 'Procure Ino de manhã' : 'Visita',
    detail, target: shop,
  };
}

export function yukiRoomGuide(c: Campaign): ClanGuide | undefined {
  if (!yukiRoomUnlocked(c) || (c.profile.clan !== 'Yuki' && !c.seen.includes(YUKI_ROOM_MAP))) return;
  const trial = yukiRoomTrial(c);
  const spot = trial?.target ?? YUKI_ROOM_BOOK;
  const target: ClanGuideTarget = c.map === YUKI_ROOM_MAP
    ? { map: YUKI_ROOM_MAP, label: spot.label, spot }
    : c.map === SEAL_ROOM_MAP || c.seen.includes(SEAL_ROOM_MAP)
      ? { map: SEAL_ROOM_MAP, label: YUKI_ROOM_NAME, spot: YUKI_ROOM_DOOR }
      : { map: 'torre', label: 'Entrada da Sala dos Selos', spot: SEAL_ROOM_DOOR };
  if (!yukiRoomOpen(c)) return {
    title: YUKI_ROOM_TITLE, status: 'Pausada', target, detail: 'Aguarde a guarda liberar o arquivo.',
  };
  if (trial) return {
    title: YUKI_ROOM_TITLE, status: trial.measured ? 'Medida anotada' : trial.bridge ? 'Passarela firme' : 'Ficha aberta', target,
    detail: trial.measured ? 'Volte pela passarela e registre a leitura no livro.' : trial.bridge
      ? `Cruze pelo ${trial.bridge.name.toLowerCase()} e confira a régua.` : 'Leia o nível da água na estação dos apoios.',
  };
  return {
    title: YUKI_ROOM_TITLE, status: yukiRoomDone(c) ? 'Medida de hoje registrada' : 'Prática à tarde', target,
    detail: yukiRoomDone(c) ? 'Volte em outra tarde para aferir o novo nível.'
      : 'Na Torre do Hokage, entre na Sala dos Selos. A porta azul-esverdeada no lado oeste leva à câmara.',
  };
}

export function chinoikeRoomGuide(c: Campaign): ClanGuide | undefined {
  if (!chinoikeRoomUnlocked(c) || (c.profile.clan !== 'Chinoike' && !c.seen.includes(CHINOIKE_ROOM_MAP))) return;
  const trial = chinoikeRoomTrial(c);
  const spot = trial?.target ?? CHINOIKE_ROOM_BOOK;
  const target: ClanGuideTarget = c.map === CHINOIKE_ROOM_MAP
    ? { map: CHINOIKE_ROOM_MAP, label: spot.label, spot }
    : c.map === 'sala-selos' || c.seen.includes('sala-selos')
      ? { map: 'sala-selos', label: CHINOIKE_ROOM_NAME, spot: CHINOIKE_ROOM_DOOR }
      : { map: 'torre', label: 'Entrada da Sala dos Selos', spot: SEAL_ROOM_DOOR };
  if (!chinoikeRoomOpen(c)) return {
    title: CHINOIKE_ROOM_TITLE, status: 'Pausada', target, detail: 'Aguarde a guarda liberar o arquivo.',
  };
  if (trial) return {
    title: CHINOIKE_ROOM_TITLE, status: trial.ready ? 'Impressão pronta' : 'Molde em ajuste', target,
    detail: trial.ready ? 'Registre a cópia no livro.' : 'Gire as três peças na mesa de impressão.',
  };
  return {
    title: CHINOIKE_ROOM_TITLE, status: chinoikeRoomDone(c) ? 'Cópia de hoje registrada' : 'Prática à tarde', target,
    detail: chinoikeRoomDone(c) ? 'Volte em outra tarde para copiar outra chapa.'
      : 'Entre na Sala dos Selos, na Torre do Hokage. A porta de bronze no lado leste leva ao Anexo das Chapas.',
  };
}

export function kuramaRoomGuide(c: Campaign): ClanGuide | undefined {
  if (!kuramaRoomUnlocked(c) || (c.profile.clan !== 'Kurama' && !c.seen.includes(KURAMA_ROOM_MAP))) return;
  const trial = kuramaRoomTrial(c);
  const spot = trial?.target ?? KURAMA_ROOM_BOOK;
  const target: ClanGuideTarget = c.map === KURAMA_ROOM_MAP
    ? { map: KURAMA_ROOM_MAP, label: spot.label, spot }
    : { map: 'torre', label: 'Entrada da Sala dos Ecos', spot: KURAMA_ROOM_DOOR };
  if (!kuramaRoomOpen(c)) return {
    title: KURAMA_ROOM_TITLE, status: 'Pausada', target, detail: 'Aguarde a guarda reabrir o acesso à sala.',
  };
  if (trial) return {
    title: KURAMA_ROOM_TITLE, status: `${trial.matches}/${trial.total} sinetas confirmadas`, target,
    detail: trial.matches === trial.total ? 'Volte ao caderno para registrar a série.' : 'Compare o primeiro toque com o retorno nas sinetas.',
  };
  if (kuramaRoomDone(c)) return {
    title: KURAMA_ROOM_TITLE, status: 'Treino de hoje registrado', target, detail: 'Volte em outra tarde para uma série nova.',
  };
  return {
    title: KURAMA_ROOM_TITLE, status: c.period !== 1 ? 'Treino à tarde'
      : kuramaRoomKurenai(c) ? 'Treino opcional' : 'Aguarde Kurenai',
    detail: 'Na Torre do Hokage, procure a porta violeta à esquerda da recepção. Kurenai acompanha a escuta quando está na vila.',
    target,
  };
}

export function kaguyaDrillGuide(c: Campaign): ClanGuide | undefined {
  if (!kaguyaDrillUnlocked(c) || (c.profile.clan !== 'Kaguya' && !c.seen.includes('hospital')
    && !c.seen.includes(KAGUYA_DRILL_MAP) && !kaguyaDrillProgress(c))) return;
  const trial = kaguyaDrillProgress(c);
  const spot = trial?.target ?? KAGUYA_DRILL_RACK;
  const target: ClanGuideTarget = c.map === KAGUYA_DRILL_MAP
    ? { map: KAGUYA_DRILL_MAP, label: spot.label, spot }
    : { map: 'hospital', label: KAGUYA_DRILL_NAME, spot: KAGUYA_DRILL_DOOR };
  if (!kaguyaRoomOpen(c)) return {
    title: KAGUYA_DRILL_TITLE, status: 'Pausado', detail: 'A sala abre quando a recepção do Hospital está atendendo.', target,
  };
  if (trial) return {
    title: KAGUYA_DRILL_TITLE, status: c.map !== KAGUYA_DRILL_MAP ? 'Exercício aguardando na sala'
      : trial.carrying ? 'Em transporte' : 'Ajustando apoios', target,
    detail: c.map !== KAGUYA_DRILL_MAP ? 'Retome o exercício na Sala de Resgate, à esquerda da recepção.'
      : trial.carrying ? 'Leve a maca ao suporte à direita da sala.' : 'Confira a carga da maca na bancada.',
  };
  return {
    title: KAGUYA_DRILL_TITLE, status: kaguyaDrillDone(c) ? 'Treino de hoje registrado' : 'Treino opcional à tarde', target,
    detail: kaguyaDrillDone(c) ? 'Volte em outra tarde para refazer o percurso.'
      : 'A Sala de Resgate fica à esquerda da recepção do Hospital de Konoha.'
        + (kaguyaDrillAdvanced(c) ? ' A ficha de Kaede permite praticar a Espora Óssea.' : ''),
  };
}

export function cisternFlowGuide(c: Campaign): ClanGuide | undefined {
  if (!cisternFlowUnlocked(c) || !c.seen.includes('cisterna')) return;
  const trial = cisternFlowTrial(c);
  const target: ClanGuideTarget = c.map === 'cisterna'
    ? { map: 'cisterna', label: CISTERN_NAME, spot: trial?.target ?? CISTERN_FLOW_RACK }
    : { map: 'bosque', label: 'Entrada da cisterna', spot: CISTERN_MOUTH };
  if (HOZUKI_CISTERN.suspended(c)) return {
    title: CISTERN_FLOW_TITLE, status: 'Pausado', detail: 'Aguarde a patrulha liberar a trilha.', target,
  };
  if (trial) return {
    title: CISTERN_FLOW_TITLE, status: trial.aligned ? 'Corrente estabilizada' : 'Leitura em andamento', target,
    detail: trial.aligned ? 'Registre a leitura na bancada.' : 'Confira a vazão nos canais de teste a leste.',
  };
  return {
    title: CISTERN_FLOW_TITLE, status: cisternFlowDone(c) ? 'Treino de hoje registrado' : 'Treino opcional à tarde', target,
    detail: cisternFlowDone(c) ? 'Volte em outra tarde para medir uma nova sequência.'
      : 'Consulte a bancada junto à comporta de alívio, na cisterna da Floresta de Konoha.'
        + (cisternFlowAdvanced(c) ? ' A planta de Aki permite praticar a Hidratação Parcial.' : ''),
  };
}

export function fumaPostGuide(c: Campaign): ClanGuide | undefined {
  if (!fumaPostUnlocked(c) || (c.profile.clan !== 'Fūma' && !c.seen.includes(FUMA_POST_MAP))) return;
  const trial = fumaPostTrial(c);
  const target: ClanGuideTarget = c.map === FUMA_POST_MAP
    ? { map: FUMA_POST_MAP, label: FUMA_POST_NAME, spot: trial?.target ?? FUMA_POST_RACK }
    : { map: 'bosque', label: 'Entrada do Posto Fūma', spot: FUMA_POST_DOOR };
  if (FUMA_FIELD.suspended(c)) return {
    title: FUMA_POST_NAME, status: 'Acesso suspenso', target,
    detail: 'Aguarde a guarda liberar a trilha da margem leste.',
  };
  if (trial) return {
    title: FUMA_POST_TITLE, status: `${trial.hits}/${trial.total} alvos`, target,
    detail: trial.hits === trial.total ? 'Devolva o equipamento na bancada para registrar.'
      : `Próxima pista · ${trial.target.label}.`,
  };
  if (fumaPostDone(c)) return {
    title: FUMA_POST_NAME, status: 'Treino de hoje registrado', target, detail: 'Volte em outra tarde para repetir o circuito.',
  };
  return {
    title: FUMA_POST_NAME, status: fumaPostInstructor(c) ? 'Treino opcional' : 'Atendimento à tarde', target,
    detail: 'Siga a trilha da margem leste da Floresta de Konoha até a placa com a shuriken.'
      + (fumaPostAccess(c) ? ' Tenten supervisiona o circuito quando está na vila.'
        : ` Visitantes precisam de ${FUMA_POST_TRUST} de confiança com Tenten para usar as pistas.`),
  };
}

export function sarutobiPostGuide(c: Campaign): ClanGuide | undefined {
  if (!sarutobiPostOpen(c) || (c.profile.clan !== 'Sarutobi' && !sarutobiPostKnown(c))) return;
  const trial = sarutobiPostTrial(c);
  const target: ClanGuideTarget = c.map === SARUTOBI_POST_MAP
    ? { map: SARUTOBI_POST_MAP, label: SARUTOBI_POST_NAME, spot: trial?.target ?? SARUTOBI_POST_BOOK }
    : { map: 'torre', label: 'Entrada do Posto Sarutobi', spot: SARUTOBI_POST_DOOR };
  if (trial) return {
    title: SARUTOBI_POST_TITLE, status: trial.copied ? 'Código confirmado' : 'Aguardando o sinal', target,
    detail: trial.copied ? 'Responda à ronda no braseiro do terraço.' : 'Observe e repita o código no mirante do terraço.',
  };
  return {
    title: SARUTOBI_POST_NAME, status: sarutobiPostDone(c) ? 'Turno de hoje confirmado' : 'Treino de sinais à tarde', target,
    detail: sarutobiPostDone(c) ? 'Volte em outra tarde para treinar um novo código.'
      : 'O acesso fica na porta à direita da entrada da Torre do Hokage.'
        + (sarutobiPostAdvanced(c) ? ' O turno com a Brasa de Cobertura está disponível.' : ''),
  };
}

export function senjuAnnexGuide(c: Campaign): ClanGuide | undefined {
  if (!senjuAnnexOpen(c) || (c.profile.clan !== 'Senju' && !senjuAnnexKnown(c))) return;
  const trial = senjuAnnexTrial(c);
  const target: ClanGuideTarget = trial?.step === 'entregar'
    ? { map: 'hospital', label: 'Hospital de Konoha', spot: HOSPITAL_DESK }
    : c.map === SENJU_ANNEX_MAP
      ? { map: SENJU_ANNEX_MAP, label: SENJU_ANNEX_NAME, spot: trial?.step === 'embalar' ? SENJU_ANNEX_PACK
        : trial?.step === 'separar' ? SENJU_ANNEX_SHELVES[SENJU_ANNEX_REQUESTS[trial.request].stock] : SENJU_ANNEX_REGISTER }
      : { map: 'hospital', label: 'Entrada do Anexo Senju', spot: SENJU_ANNEX_DOOR };
  if (trial) return {
    title: SENJU_ANNEX_TITLE,
    status: trial.step === 'entregar' ? 'Volume pronto para entrega' : 'Preparação em andamento',
    detail: trial.step === 'entregar' ? 'Leve o volume à recepção de Kaede.'
      : SENJU_ANNEX_REQUESTS[trial.request].note,
    target,
  };
  if (senjuAnnexDone(c)) return {
    title: SENJU_ANNEX_NAME, status: 'Reposição de hoje entregue', detail: 'Volte em outra tarde para conferir o próximo pedido.', target,
  };
  return {
    title: SENJU_ANNEX_NAME, status: 'Reposição opcional à tarde', target,
    detail: 'Entre pela porta verde no corredor leste do Hospital de Konoha.'
      + (senjuAnnexReserve(c) ? ' O recibo da floresta libera o pedido da reserva da ronda.' : ''),
  };
}

export function uchihaCourtyardGuide(c: Campaign): ClanGuide | undefined {
  if (!uchihaCourtyardOpen(c) || (c.profile.clan !== 'Uchiha' && !uchihaCourtyardKnown(c))) return;
  const trial = uchihaLanternTrial(c);
  const target: ClanGuideTarget = c.map === UCHIHA_COURT_MAP
    ? { map: UCHIHA_COURT_MAP, label: UCHIHA_COURT_NAME, spot: trial?.order[trial.count] ?? UCHIHA_COURT_DESK }
    : { map: 'rua', label: 'Entrada do Pátio do Leque', spot: UCHIHA_COURT_DOOR };
  if (trial) return {
    title: UCHIHA_LANTERN_TITLE, status: `${trial.count}/${trial.order.length} lanternas acesas`, target,
    detail: trial.count === trial.order.length ? 'Volte à mesa de vigília para registrar a ronda.'
      : `Ordem da ronda · ${trial.order.map(lantern => lantern.label).join(' → ')}`,
  };
  return {
    title: UCHIHA_COURT_NAME, status: uchihaLanternDone(c) ? 'Ronda de hoje registrada' : 'Travessa oeste de Konoha', target,
    detail: uchihaCourtyardRecord(c)
      ? 'A mesa de vigília reúne o registro da família e as instruções de treino.'
      : 'A entrada fica na Rua da Academia, a oeste do Ichiraku, na placa com o leque.',
  };
}

export function sealRoomGuide(c: Campaign): ClanGuide | undefined {
  if (!sealRoomUnlocked(c) || (c.profile.clan !== 'Uzumaki' && !sealRoomKnown(c))) return;
  const trial = sealRoomTrial(c);
  const target: ClanGuideTarget = c.map === SEAL_ROOM_MAP
    ? { map: SEAL_ROOM_MAP, label: SEAL_ROOM_NAME, spot: trial?.target ?? SEAL_ROOM_INDEX }
    : { map: 'torre', label: 'Entrada da Sala dos Selos', spot: SEAL_ROOM_DOOR };
  if (trial) return {
    title: SEAL_ROOM_MODES[trial.mode].title, status: 'Em andamento', target,
    detail: trial.step === 'tracar' ? sealRoomBrief(c, trial.mode).goal : 'Leve o selo à caixa de aferição para confirmar o trabalho.',
  };
  return {
    title: SEAL_ROOM_NAME, target, status: sealRoomDone(c) ? 'Treino de hoje concluído' : 'Treino de Fūinjutsu à tarde',
    detail: sealRoomDone(c) ? 'Volte em outra tarde para trabalhar em outro molde.'
      : 'A porta com a espiral fica à esquerda da entrada da Torre.'
        + (sealRoomRestoration(c) ? ' O caderno recuperado já está disponível para o restauro.' : ''),
  };
}

export function aburameGardenGuide(c: Campaign): ClanGuide | undefined {
  if (!aburameGardenOpen(c) || (c.profile.clan !== 'Aburame' && !aburameGardenKnown(c))) return;
  const trial = aburameGardenTrial(c);
  const target: ClanGuideTarget = c.map === ABURAME_GARDEN_MAP
    ? { map: ABURAME_GARDEN_MAP, label: ABURAME_GARDEN_NAME, spot: trial && trial.step !== 'escolha' ? trial.target : ABURAME_GARDEN_DESK }
    : { map: 'bosque', label: 'Entrada do Horto Aburame', spot: ABURAME_GARDEN_DOOR };
  if (trial) return {
    title: ABURAME_GARDEN_TITLE, status: 'Em andamento',
    detail: trial.step === 'escolha' ? `Vento vindo de ${aburameGardenWind(c)}. Procure o anteparo no lado de onde vem o vento.`
      : trial.step === 'recuo' ? 'Recolha os insetos que voltaram à estação e tente a outra saída.'
        : `Próxima parada · ${trial.target.label}`,
    target,
  };
  if (aburameGardenDone(c)) return {
    title: ABURAME_GARDEN_TITLE, status: 'Treino de hoje concluído', detail: 'Volte em outra tarde para observar o vento novamente.', target,
  };
  return {
    title: ABURAME_GARDEN_NAME, status: 'Treino opcional à tarde',
    detail: aburameGardenAccess(c) ? 'Entre pela placa azul com o besouro, logo no início da Floresta de Konoha.'
      : `Shino empresta insetos de treino a visitantes com ${ABURAME_GARDEN_TRUST} de confiança.`,
    target,
  };
}

export function inuzukaYardGuide(c: Campaign): ClanGuide | undefined {
  if (!inuzukaYardOpen(c) || (c.profile.clan !== 'Inuzuka' && !inuzukaYardKnown(c))) return;
  const target: ClanGuideTarget = c.map === INUZUKA_YARD_MAP
    ? { map: INUZUKA_YARD_MAP, label: INUZUKA_YARD_NAME, spot: INUZUKA_SCENT_BOARD }
    : { map: 'rua', label: 'Entrada do Canil Inuzuka', spot: INUZUKA_YARD_DOOR };
  if (inuzukaScentActive(c)) {
    const next = INUZUKA_SCENT_STATIONS.find(station => c.flags[station.id] !== true) ?? INUZUKA_SCENT_BOARD;
    const notes = inuzukaScentNotes(c).map(station => `${station.label} · ${inuzukaScentClue(c, station)}`);
    return {
      title: INUZUKA_SCENT_TITLE, status: 'Em andamento',
      detail: [`Amostra de referência · ${INUZUKA_REFERENCE_SCENT}`, ...notes].join('. '),
      target: { ...target, spot: next },
    };
  }
  if (inuzukaYardDone(c)) return {
    title: INUZUKA_SCENT_TITLE, status: 'Treino de hoje concluído', detail: 'Kiba prepara outra pista na próxima tarde.', target,
  };
  return {
    title: INUZUKA_YARD_NAME, status: 'Treino opcional à tarde',
    detail: inuzukaYardAccess(c)
      ? 'Procure a placa de pata no extremo leste da Rua da Academia, depois da floricultura.'
      : `Kiba empresta Akamaru para visitantes com ${INUZUKA_YARD_TRUST} de confiança.`,
    target,
  };
}

export function akimichiPavilionGuide(c: Campaign): ClanGuide | undefined {
  if (!akimichiPavilionOpen(c) || (c.profile.clan !== 'Akimichi' && !akimichiPavilionKnown(c))) return;
  const cargo = akimichiCargo(c);
  const target = c.map === AKIMICHI_PATIO_MAP
    ? { map: AKIMICHI_PATIO_MAP, label: AKIMICHI_PATIO_NAME, spot: cargo?.target ?? AKIMICHI_PAVILION } as const
    : { map: 'rua', label: 'Entrada do Pátio Akimichi', spot: AKIMICHI_PATIO_DOOR } as const;
  if (cargo) return {
    title: AKIMICHI_CARGO_TITLE, status: 'Em andamento',
    detail: `${AKIMICHI_LOADS[cargo.load].label} · ${cargo.step === 'volta' ? 'Devolva o fardo ao pavilhão.' : `Próxima parada: ${cargo.target.label}.`}`,
    target,
  };
  if (akimichiPavilionDone(c)) return {
    title: AKIMICHI_PAVILION_TITLE, status: 'Treino de hoje concluído', detail: 'Volte em outra tarde para fazer o circuito novamente.', target,
  };
  return {
    title: AKIMICHI_PAVILION_TITLE, status: 'Treino opcional à tarde',
    detail: akimichiPavilionInvitation(c)
      ? 'A travessa ao sul do Ichiraku, na Rua da Academia, leva ao Pátio Akimichi.'
      : `Entre pela travessa ao sul do Ichiraku. Para participar, ganhe ${AKIMICHI_PAVILION_TRUST} de confiança com Chōji.`,
    target,
  };
}

export function clanGuide(c: Campaign): ClanGuide {
  const clan = c.profile.clan;
  if (c.era !== 'classico' || c.rank === 'Estudante da Academia') return {
    title: 'Primeiros passos', status: 'Academia', detail: ACADEMY,
  };
  if (clan === 'Sem clã') return villageMissionGuide(c);
  const field = fieldGuide(c);
  if (field) return field;
  const lesson = clanLesson(c);
  if (lesson) return trainAt(c, lesson.title, lesson.coach, lesson.location, lesson.missing);

  if (clan === 'Yuki') {
    const trial = yukiTrial(c);
    const guard = yukiGuardTrial(c);
    if (trial.state === 'stats' || trial.state === 'ready' || guard) {
      const missing = trial.state === 'stats' ? trial.missing : guard?.missing ?? [];
      const requirement = missing.length ? ` Antes do exercício, melhore ${missing.join(' · ')}.` : '';
      return atFieldSpot('Caderno da família Yuki',
        'Examine a Pedra de meditação, junto ao lago do Campo de Treino, quando tiver uma ação de treino.' + requirement,
        MEDITATION, !!missing.length);
    }
  }
  const ocular = ocularTrial(c);
  if (ocular && !ocular.story) {
    const requirement = ocular.missing.length ? ` Antes do exercício, melhore ${ocular.missing.join(' · ')}.` : '';
    return atFieldSpot('Prática de percepção',
      'Examine a Pedra de meditação, junto ao lago do Campo de Treino, quando tiver uma ação de treino.' + requirement,
      MEDITATION, !!ocular.missing.length);
  }
  const vision = byakuganLesson(c);
  if (vision) return trainAt(c, 'Visão de campo', 'neji', 'campo', vision.ready ? []
    : [`domínio da Palma do Jūken ${vision.mastery}/${vision.minimum}%`]);
  const palms = hyugaPalmsTrial(c);
  if (palms) return trainAt(c, palms.technique.name, 'neji', 'campo', palms.missing);
  const kaiten = kaitenLesson(c);
  if (kaiten) {
    if (!hyugaDojoOpen(c)) return { title: kaiten.technique.name, status: 'Dojô fechado', detail: 'Aguarde a reabertura do Dojô Hyūga.' };
    const guide = trainAt(c, kaiten.technique.name, 'neji', 'dojo-hyuga', kaiten.missing, 0);
    if (dojoPracticeUsed(c)) return { ...guide, status: 'Treino de hoje concluído', detail: 'Volte ao Dojô Hyūga amanhã pela manhã. ' + guide.detail };
    return guide;
  }
  const expansion = akimichiRollLesson(c);
  if (expansion) return trainAt(c, AKIMICHI_DRILL_TITLE, 'choji', 'campo', expansion.missing);
  const watchfire = watchfireTrial(c);
  if (watchfire) {
    const requirement = watchfire.missing.length ? ` Antes da prática, melhore ${watchfire.missing.join(' · ')}.` : '';
    return {
      title: 'Treino do registro da família', status: watchfire.missing.length ? 'Requisitos de treino' : 'Treino de clã',
      detail: 'Pratique na mesa de vigília do Pátio do Leque ou no posto de jutsus do Campo de Treino.' + requirement,
      target: c.map === UCHIHA_COURT_MAP ? { map: UCHIHA_COURT_MAP, label: UCHIHA_COURT_NAME, spot: UCHIHA_COURT_DESK } : JUTSU_POST,
    };
  }
  if (geninStage(c) !== 'concluida') return {
    title: 'Próximo passo', status: 'Formação Genin',
    detail: TEAM,
  };
  if (ocular?.story || clan === 'Uchiha' && !UCHIHA_RECORD.eligible(c)) return {
    title: 'Próximo passo', status: 'Campanha', detail: WAIT,
  };
  const source = MISSIONS[clan];
  if (source && localMissionState(c, source.mission) === 'concluida') return {
    title: 'Missão de clã concluída', status: 'Concluída', detail: 'Seu relato ficou registrado neste Diário.',
  };
  return { title: 'Treinos do clã', status: 'Treino concluído',
    detail: 'Você pode praticar as técnicas aprendidas no posto de jutsus do Campo de Treino.',
    target: JUTSU_POST };
}
