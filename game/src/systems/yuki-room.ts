import { HYOTON } from '../data/jutsus';
import {
  YUKI_ROOM_BANK, YUKI_ROOM_BOOK, YUKI_ROOM_GAUGE, YUKI_ROOM_LANES, YUKI_ROOM_MAP, yukiRoomWalkable,
  type YukiRoomLane, type YukiRoomMode,
} from '../data/yuki-room';
import { addLog, type Campaign } from '../state/campaign';
import { geninStage } from './genin';
import { woodsPatrolClosed } from './konoha-forest';
import { practice, train } from './progression';
import { spendAction } from './world';
import { YUKI_ICE_COST, yukiSurveyStage } from './yuki-gauge';

export const YUKI_ROOM_TITLE = 'Calibração da régua';
export const YUKI_ROOM_COST = { madeira: { stamina: 3, chakra: 0 }, gelo: { stamina: 0, chakra: YUKI_ICE_COST } } as const;
const DAY = 'yuki-medicoes-dia';
const MODE = 'yuki-medicoes-modo';
const BRIDGE = 'yuki-medicoes-passarela';
const READ = 'yuki-medicoes-medida';
const DONE = 'yuki-medicoes-concluida';

export const yukiRoomUnlocked = (c: Campaign) => c.era === 'classico' && geninStage(c) === 'concluida';
export const yukiRoomOpen = (c: Campaign) => yukiRoomUnlocked(c) && !woodsPatrolClosed(c);
export const yukiRoomAdvanced = (c: Campaign) => yukiSurveyStage(c) === 'concluida';
export const yukiRoomDone = (c: Campaign) => c.flags[DONE] === c.day;
export const yukiRoomCanWork = (c: Campaign) => yukiRoomOpen(c) && c.period === 1 && c.actions > 0;
export const yukiRoomLevel = (c: Campaign) => YUKI_ROOM_LANES[((c.seed >>> 0) + c.day) % YUKI_ROOM_LANES.length];

export function yukiRoomBridge(c: Campaign): { lane: YukiRoomLane; mode: YukiRoomMode } | undefined {
  if (c.map !== YUKI_ROOM_MAP || c.flags[DAY] !== c.day || yukiRoomDone(c)) return;
  const lane = yukiRoomLevel(c), mode = c.flags[MODE];
  if (c.flags[BRIDGE] !== lane.id || (mode !== 'madeira' && mode !== 'gelo')) return;
  return { lane, mode };
}

function near(c: Campaign, { x, y, r }: { x: number; y: number; r: number }) {
  return c.map === YUKI_ROOM_MAP && Math.hypot(c.x - x, c.y - y) < r
    && yukiRoomWalkable(c.x, c.y, yukiRoomBridge(c)?.lane);
}

export function yukiRoomTrial(c: Campaign): {
  mode: YukiRoomMode;
  bridge?: YukiRoomLane;
  measured: boolean;
  target: typeof YUKI_ROOM_BANK | typeof YUKI_ROOM_GAUGE | typeof YUKI_ROOM_BOOK;
} | undefined {
  if (c.map !== YUKI_ROOM_MAP || c.flags[DAY] !== c.day || yukiRoomDone(c)) return;
  const mode = c.flags[MODE];
  if (mode !== 'madeira' && (mode !== 'gelo' || !yukiRoomAdvanced(c))) return;
  const bridge = yukiRoomBridge(c)?.lane;
  const measured = !!bridge && c.flags[READ] === true;
  return { mode, bridge, measured, target: measured ? YUKI_ROOM_BOOK : bridge ? YUKI_ROOM_GAUGE : YUKI_ROOM_BANK };
}

export function startYukiRoom(c: Campaign, mode: YukiRoomMode) {
  const cost = YUKI_ROOM_COST[mode];
  if (!near(c, YUKI_ROOM_BOOK) || !yukiRoomCanWork(c) || yukiRoomDone(c) || yukiRoomTrial(c)
    || (mode === 'gelo' && !yukiRoomAdvanced(c)) || c.stamina < cost.stamina || c.chakra < cost.chakra) return false;
  c.flags[DAY] = c.day;
  c.flags[MODE] = mode;
  delete c.flags[BRIDGE];
  delete c.flags[READ];
  return true;
}

export function stopYukiRoom(c: Campaign) {
  if (c.flags[DAY] === undefined) return false;
  delete c.flags[DAY];
  delete c.flags[MODE];
  delete c.flags[BRIDGE];
  delete c.flags[READ];
  return true;
}

export function crossYukiRoom(c: Campaign, lane: string) {
  const trial = yukiRoomTrial(c);
  if (!trial || trial.bridge || !near(c, YUKI_ROOM_BANK) || !yukiRoomCanWork(c) || lane !== yukiRoomLevel(c).id) return false;
  c.flags[BRIDGE] = lane;
  return true;
}

export function measureYukiRoom(c: Campaign) {
  const trial = yukiRoomTrial(c);
  if (!trial?.bridge || trial.measured || !near(c, YUKI_ROOM_GAUGE) || !yukiRoomCanWork(c)) return false;
  c.flags[READ] = true;
  return true;
}

export function finishYukiRoom(c: Campaign) {
  const trial = yukiRoomTrial(c);
  if (!trial?.measured || !near(c, YUKI_ROOM_BOOK) || !yukiRoomCanWork(c)) return;
  const cost = YUKI_ROOM_COST[trial.mode];
  if (c.stamina < cost.stamina || c.chakra < cost.chakra) return;
  c.stamina -= cost.stamina;
  c.chakra -= cost.chakra;
  train(c, trial.mode === 'gelo' ? 'Controle de chakra' : 'Percepção', .7);
  const mastery = trial.mode === 'gelo' ? practice(c, HYOTON, 9) : 0;
  c.flags[DONE] = c.day;
  stopYukiRoom(c);
  addLog(c, 'Conferiu a régua de treino e registrou a medida na Câmara de Medições.');
  return { mastery, nightfall: spendAction(c) };
}
