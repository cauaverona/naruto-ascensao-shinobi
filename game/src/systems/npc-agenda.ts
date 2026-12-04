import { CHARACTERS, type Period, type Spot } from '../data/characters';
import { ARENA_SENSEI, ARENA_TEAM } from '../data/chunin-arena-map';
import { FOREST_SENSEI, FOREST_TEAM } from '../data/forest-map';
import { MAKI_SPOT } from '../data/genin-assignments';
import { SUNA_SENSEI, SUNA_TEAM } from '../data/sand-frontier-map';
import { ROAD_SENSEI, ROAD_TEAM } from '../data/waves-road-map';
import { VILLAGE_SENSEI, VILLAGE_TEAM } from '../data/waves-village-map';
import { FUMA_POST_MAP, FUMA_POST_TENTEN } from '../data/fuma-post';
import { KURAMA_ROOM_KURENAI, KURAMA_ROOM_MAP } from '../data/kurama-room';
import { WOODS_TENTEN } from '../data/konoha-forest';
import { HYUGA_HINATA_POST, HYUGA_NEJI_POST } from '../data/hyuga-dojo';
import { AKIMICHI_COACH_POST, AKIMICHI_PATIO_MAP } from '../data/akimichi-pavilion';
import { INUZUKA_COACH, INUZUKA_YARD_MAP } from '../data/inuzuka-yard';
import { ABURAME_GARDEN_MAP, ABURAME_GARDEN_SHINO } from '../data/aburame-garden';
import { SARUTOBI_POST_ASUMA, SARUTOBI_POST_MAP } from '../data/sarutobi-post';
import { hyugaDojoOpen } from './hyuga-dojo';
import { woodsPatrolClosed } from './konoha-forest';
import { MEMORIAL_GUIDE, MEMORIAL_VISITOR } from '../data/memorial';
import { memorialGuidePresent, memorialVisitorPresent } from './memorial';
import type { Campaign } from '../state/campaign';
import { classicChapter } from './classic';
import {
  assignmentPaused, geninStage, missionDeferred, nextPatrolPost, senseiId, SUPPLIES, teamMembers, type GeninStage,
} from './genin';
import { invasionRoute } from './invasion';
import { followsRoutine, worldPhase } from './narrative';
import { YAMANAKA_INO } from '../data/yamanaka-shop';
import { rescueGuide } from './rescue';
import { valleyReportPending } from './valley';
import { wavesStage } from './waves';

export type NpcDuty = 'evacuacao' | 'reparos';
export interface NpcAppointment extends Spot {
  id: string;
  duty?: NpcDuty;
  expedition: boolean;
}

export const IRUKA_POST = { map: 'rua', x: 458, y: 222, dir: 'down' } as const;
const TRAINING_POST = { map: 'campo', x: 318, y: 266, dir: 'down' } as const;
const STREET_POST = { map: 'rua', x: 630, y: 224, dir: 'down' } as const;

export const FIRST_MORNING: Partial<Record<string, Spot>> = {
  iruka: IRUKA_POST,
  naruto: { map: 'rua', x: 356, y: 230, dir: 'down', route: [[379, 230], [379, 217], [356, 217], [356, 230]] },
  sasuke: { map: 'rua', x: 542, y: 219, dir: 'down', route: [[558, 219], [542, 219]] },
  sakura: { map: 'rua', x: 506, y: 256, dir: 'down', route: [[506, 243], [521, 243], [521, 256], [506, 256]] },
  emi: { map: 'rua', x: 315, y: 258, dir: 'right', route: [[379, 258], [379, 270], [315, 270], [315, 258]] },
  gen: { map: 'rua', x: 190, y: 215, dir: 'down' },
};

const OUTPOSTS = {
  estrada: { sensei: ROAD_SENSEI, team: ROAD_TEAM },
  floresta: { sensei: FOREST_SENSEI, team: FOREST_TEAM },
  ondas: { sensei: VILLAGE_SENSEI, team: VILLAGE_TEAM },
  arena: { sensei: ARENA_SENSEI, team: ARENA_TEAM },
  suna: { sensei: SUNA_SENSEI, team: SUNA_TEAM },
  vale: { sensei: { x: 70, y: 127 }, team: [{ x: 80, y: 202 }, { x: 103, y: 202 }] },
} as const;
type Outpost = keyof typeof OUTPOSTS;

const DUTY_STATIONS: Partial<Record<string, Spot>> = {
  sakura: { map: 'rua', x: 509, y: 286, dir: 'left', route: [[522, 286], [509, 286]] },
  shikamaru: { map: 'rua', x: 333, y: 256, dir: 'right', route: [[352, 256], [333, 256]] },
};

export function mentorLocation(stage: GeninStage): Spot | undefined {
  if (stage === 'encontro' || stage === 'sinos' || stage === 'suprimentos-ordem') return TRAINING_POST;
  if (stage === 'entrega' || stage === 'tora-ordem' || stage === 'retorno' || stage === 'ondas'
    || stage === 'selo-ordem' || stage === 'selo-pistas' || stage === 'patrulha-ordem' || stage === 'patrulha-relato') return STREET_POST;
}

export function valleyWitness(c: Campaign) {
  return rescueGuide(c) || teamMembers(c).find(id => id !== 'sasuke' && c.npcs[id]?.alive) || senseiId(c);
}

export function recordTeamDeployment(c: Campaign) {
  const chapter = classicChapter(c);
  if (!chapter || c.map !== chapter.area || !Object.hasOwn(OUTPOSTS, c.map)
    || c.flags['equipe-em-campo'] === chapter.id) return false;
  c.flags['equipe-em-campo'] = chapter.id;
  return true;
}

function expeditionMap(c: Campaign, chapter: ReturnType<typeof classicChapter>): Outpost | undefined {
  if (chapter && Object.hasOwn(OUTPOSTS, chapter.area)
    && (c.map === chapter.area || c.flags['equipe-em-campo'] === chapter.id)) return chapter.area as Outpost;

  const trip = wavesStage(c);
  if (trip && trip !== 'partida' && (!chapter || chapter.id === 'barco') && !c.flags['classico-final']) return 'estrada';
}

export function npcAgenda(c: Campaign, inClass = false, period: Period = c.period, visitingMap = c.map): NpcAppointment[] {
  const stage = geninStage(c);
  const onBreak = assignmentPaused(c);
  const rally = stage && !onBreak ? mentorLocation(stage) : undefined;
  const mentor = stage ? senseiId(c) : '';
  const team = stage ? teamMembers(c) : [];
  const deferred = missionDeferred(c);
  const chapter = classicChapter(c);
  const expedition = expeditionMap(c, chapter);
  const searching = chapter?.id === 'som' && expedition === 'floresta';
  const guide = searching ? rescueGuide(c) : '';
  const witness = chapter?.id === 'vale' && expedition === 'vale' ? valleyWitness(c) : '';
  const phase = worldPhase(c);
  const duty = phase === 'invasao' && invasionRoute(c) ? 'evacuacao' : phase === 'transicao' ? 'reparos' : undefined;
  const trainingVisit = c.era === 'classico' && stage === 'concluida' && period === 1 && !woodsPatrolClosed(c);
  const agenda: NpcAppointment[] = [];

  for (const def of Object.values(CHARACTERS)) {
    const { id } = def;
    if (searching && (id === mentor || id === guide)) continue;
    if (id === witness || (id === 'iruka' && valleyReportPending(c))) continue;
    const member = team.indexOf(id);
    const isTeam = member >= 0 || id === mentor;
    const reliefPost = duty && DUTY_STATIONS[id];
    let spot: Spot | undefined;
    let assignment: NpcDuty | undefined;
    if (expedition && isTeam) {
      const outpost = OUTPOSTS[expedition];
      spot = { map: expedition, ...(outpost.team[member] ?? outpost.sensei), dir: 'down' };
    } else if (reliefPost) {
      spot = reliefPost;
      assignment = duty;
    } else if (id === 'kakashi' && !rally && memorialVisitorPresent(c, period)) spot = MEMORIAL_VISITOR;
    else if (id === mentor) spot = rally ?? TRAINING_POST;
    else if (stage && id === 'iruka') spot = IRUKA_POST;
    else if (stage === 'patrulha-rota' && !onBreak && id === 'maki' && !nextPatrolPost(c)) {
      spot = { map: 'campo', ...MAKI_SPOT, dir: 'down' };
    } else if (id === 'maki' && memorialGuidePresent(c, period)) spot = MEMORIAL_GUIDE;
    else if (stage === 'suprimentos' && !onBreak && member >= 0 && !c.flags[SUPPLIES[member].id]) {
      const supply = SUPPLIES[member];
      spot = { map: 'campo', x: supply.x + 23, y: supply.y - 3, dir: 'left' };
    } else if (stage === 'busca' && !onBreak && member >= 0) {
      spot = { map: 'campo', x: 352 + member * 30, y: 287, dir: 'down' };
    } else if (rally && !deferred && member >= 0) {
      spot = { ...rally, x: rally.x + (member === 0 ? -30 : 30), y: rally.y + 12 };
    } else if (period === 1 && c.era === 'classico' && ((id === 'asuma' && c.profile.clan === 'Sarutobi')
      || (id === 'kurenai' && c.profile.clan === 'Kurama'))) {
      spot = { map: 'campo', x: id === 'asuma' ? 429 : 405, y: 217, dir: 'down' };
    } else if (id === 'tenten' && !isTeam && stage === 'concluida' && period === 1 && c.day % 3 === 1 && !woodsPatrolClosed(c)) {
      spot = WOODS_TENTEN;
    } else if (id === 'ino' && c.era === 'classico' && stage === 'concluida' && period === 0 && !inClass && !woodsPatrolClosed(c)) {
      spot = YAMANAKA_INO;
    } else if (period === 0 && (id === 'neji' || id === 'hinata') && hyugaDojoOpen(c) && !inClass) {
      spot = id === 'neji' ? HYUGA_NEJI_POST : HYUGA_HINATA_POST;
    } else spot = (c.day === 1 && period === 0 ? FIRST_MORNING[id] : undefined) ?? def.schedule[period];

    if (id === 'tenten' && visitingMap === FUMA_POST_MAP && trainingVisit && (spot?.map === 'campo' || spot?.map === 'bosque')) {
      spot = FUMA_POST_TENTEN;
    }
    if (id === 'kurenai' && visitingMap === KURAMA_ROOM_MAP && trainingVisit && (!spot || spot.map === 'campo')) {
      spot = KURAMA_ROOM_KURENAI;
    }
    if (spot?.map === 'campo' && trainingVisit) {
      if (id === 'choji' && visitingMap === AKIMICHI_PATIO_MAP) spot = AKIMICHI_COACH_POST;
      if (id === 'kiba' && visitingMap === INUZUKA_YARD_MAP) spot = INUZUKA_COACH;
      if (id === 'shino' && visitingMap === ABURAME_GARDEN_MAP) spot = ABURAME_GARDEN_SHINO;
      if (id === 'asuma' && visitingMap === SARUTOBI_POST_MAP) spot = SARUTOBI_POST_ASUMA;
    }
    if (!spot || (spot.map === 'sala' && !inClass) || !followsRoutine(c, id, spot.map, phase)) continue;
    agenda.push({ id, ...spot, duty: assignment, expedition: spot.map === expedition && isTeam });
  }
  return agenda;
}

export function dutyDescription(duty: NpcDuty): string {
  return duty === 'evacuacao' ? 'Auxiliando a evacuação' : 'Apoiando os reparos';
}
