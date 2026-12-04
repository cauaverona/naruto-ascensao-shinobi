import { CHINOIKE_GAZE } from '../data/clan-techniques';
import { CHINOIKE_ROOM_BOOK, CHINOIKE_ROOM_MAP, CHINOIKE_ROOM_PLATE, mirrorPlateMark,
  type PlateDirection, type PlateMode } from '../data/chinoike-room';
import { addLog, type Campaign } from '../state/campaign';
import { CHINOIKE_GAZE_COST, chinoikeExpeditionStage } from './chinoike-seal';
import { geninStage } from './genin';
import { woodsPatrolClosed } from './konoha-forest';
import { practice, train } from './progression';
import { spendAction } from './world';

export const CHINOIKE_ROOM_TITLE = 'Impressão das chapas';
export const CHINOIKE_ROOM_COSTS = {
  contorno: { stamina: 3, chakra: 0 },
  verso: { stamina: 0, chakra: CHINOIKE_GAZE_COST },
} as const;
const DAY = 'chinoike-anexo-dia';
const MODE = 'chinoike-anexo-modo';
const READY = 'chinoike-anexo-impressa';
const DONE = 'chinoike-anexo-concluido';

export const chinoikeRoomUnlocked = (c: Campaign) => c.era === 'classico' && geninStage(c) === 'concluida';
export const chinoikeRoomOpen = (c: Campaign) => chinoikeRoomUnlocked(c) && !woodsPatrolClosed(c);
export const chinoikeRoomDone = (c: Campaign) => c.flags[DONE] === c.day;
export const chinoikeRoomAdvanced = (c: Campaign) => chinoikeExpeditionStage(c) === 'concluida';

function near(c: Campaign, { x, y, r }: { x: number; y: number; r: number }) {
  return c.map === CHINOIKE_ROOM_MAP && Math.hypot(c.x - x, c.y - y) < r;
}

export function chinoikeRoomCanWork(c: Campaign) {
  return chinoikeRoomOpen(c) && c.period === 1 && c.actions > 0;
}

function plateMarks(c: Campaign, mode: PlateMode): PlateDirection[] {
  const offset = ((c.seed >>> 0) + c.day) % 4;
  return (mode === 'verso' ? [1, 3, 2] : [0, 1, 3]).map(mark => ((mark + offset) % 4) as PlateDirection);
}

export function chinoikeRoomTrial(c: Campaign): {
  mode: PlateMode;
  ready: boolean;
  marks: PlateDirection[];
  target: typeof CHINOIKE_ROOM_BOOK | typeof CHINOIKE_ROOM_PLATE;
} | undefined {
  if (c.map !== CHINOIKE_ROOM_MAP || c.flags[DAY] !== c.day || chinoikeRoomDone(c)) return;
  const mode = c.flags[MODE];
  if (mode !== 'contorno' && (mode !== 'verso' || !chinoikeRoomAdvanced(c))) return;
  const ready = c.flags[READY] === true;
  return { mode, ready, marks: plateMarks(c, mode), target: ready ? CHINOIKE_ROOM_BOOK : CHINOIKE_ROOM_PLATE };
}

export function startChinoikeRoom(c: Campaign, mode: PlateMode) {
  const cost = CHINOIKE_ROOM_COSTS[mode];
  if (!near(c, CHINOIKE_ROOM_BOOK) || !chinoikeRoomCanWork(c) || chinoikeRoomDone(c) || chinoikeRoomTrial(c)
    || (mode === 'verso' && !chinoikeRoomAdvanced(c)) || c.chakra < cost.chakra || c.stamina < cost.stamina) return false;
  c.flags[DAY] = c.day;
  c.flags[MODE] = mode;
  c.flags[READY] = false;
  return true;
}

export function stopChinoikeRoom(c: Campaign) {
  if (c.flags[DAY] === undefined) return false;
  delete c.flags[DAY];
  delete c.flags[MODE];
  delete c.flags[READY];
  return true;
}

export function printChinoikeRoomPlate(c: Campaign, copy: readonly PlateDirection[]) {
  const trial = chinoikeRoomTrial(c);
  if (!trial || trial.ready || !near(c, CHINOIKE_ROOM_PLATE) || !chinoikeRoomCanWork(c)
    || trial.marks.length !== copy.length
    || trial.marks.some((mark, index) => copy[index] !== (trial.mode === 'verso' ? mirrorPlateMark(mark) : mark))) return false;
  c.flags[READY] = true;
  return true;
}

export function finishChinoikeRoom(c: Campaign) {
  const trial = chinoikeRoomTrial(c);
  if (!trial?.ready || !near(c, CHINOIKE_ROOM_BOOK) || !chinoikeRoomCanWork(c)) return;
  const cost = CHINOIKE_ROOM_COSTS[trial.mode];
  if (c.chakra < cost.chakra || c.stamina < cost.stamina) return;
  c.chakra -= cost.chakra;
  c.stamina -= cost.stamina;
  train(c, trial.mode === 'verso' ? 'Genjutsu' : 'Percepção', .7);
  const mastery = trial.mode === 'verso' ? practice(c, CHINOIKE_GAZE, 9) : 0;
  c.flags[DONE] = c.day;
  stopChinoikeRoom(c);
  addLog(c, 'Alinhou a chapa e registrou a cópia no Anexo das Chapas.');
  return { mastery, nightfall: spendAction(c) };
}
