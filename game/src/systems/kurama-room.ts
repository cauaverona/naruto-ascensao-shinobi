import { KURAMA_VEIL } from '../data/clan-techniques';
import { KURAMA_ROOM_BELLS, KURAMA_ROOM_BOOK, KURAMA_ROOM_MAP, type EchoRound } from '../data/kurama-room';
import { addLog, type Campaign } from '../state/campaign';
import { geninStage } from './genin';
import { woodsPatrolClosed } from './konoha-forest';
import { KURAMA_ECHO_COST, kuramaEchoStage } from './kurama-echo';
import { npcAgenda } from './npc-agenda';
import { practice, train } from './progression';
import { spendAction } from './world';

export const KURAMA_ROOM_TITLE = 'Escuta das sinetas';
export const KURAMA_ROOM_COSTS = {
  escuta: { stamina: 3, chakra: 0, rounds: 2 },
  veu: { stamina: 0, chakra: KURAMA_ECHO_COST, rounds: 3 },
} as const;
type Mode = keyof typeof KURAMA_ROOM_COSTS;
const DAY = 'kurama-sala-dia';
const MODE = 'kurama-sala-modo';
const MATCHES = 'kurama-sala-acertos';
const DONE = 'kurama-sala-concluida';

export const kuramaRoomUnlocked = (c: Campaign) => c.era === 'classico' && geninStage(c) === 'concluida';
export const kuramaRoomOpen = (c: Campaign) => kuramaRoomUnlocked(c) && !woodsPatrolClosed(c);
export const kuramaRoomDone = (c: Campaign) => c.flags[DONE] === c.day;
export const kuramaRoomAdvanced = (c: Campaign) => kuramaEchoStage(c) === 'concluida';

export function kuramaRoomKurenai(c: Campaign) {
  return kuramaRoomOpen(c) && c.period === 1
    && npcAgenda(c, false, c.period, KURAMA_ROOM_MAP).some(npc => npc.id === 'kurenai' && npc.map === KURAMA_ROOM_MAP);
}

function near(c: Campaign, { x, y, r }: { x: number; y: number; r: number }) {
  return c.map === KURAMA_ROOM_MAP && Math.hypot(c.x - x, c.y - y) < r;
}

function roundFor(c: Campaign, index: number, mode: Mode): EchoRound {
  const daily = ((c.seed >>> 0) + c.day) % 3;
  const source = (daily + index) % 3;
  const start = Array.from({ length: 3 }, (_, bell) => ({
    rhythm: (daily + index + bell) % 3,
    tone: mode === 'veu' ? (daily + bell * 2) % 3 : 1,
  }));
  const reply = start.map((note, bell) => {
    if (bell === source) return note;
    if (mode === 'veu' && bell === (source + 1) % 3) return { ...note, tone: (note.tone + 1) % 3 };
    return { ...note, rhythm: (note.rhythm + 1 + (index % 2)) % 3 };
  });
  return { start, reply, source };
}

export function kuramaRoomTrial(c: Campaign): {
  mode: Mode;
  matches: number;
  total: number;
  round: EchoRound;
  target: typeof KURAMA_ROOM_BOOK | typeof KURAMA_ROOM_BELLS;
} | undefined {
  if (c.map !== KURAMA_ROOM_MAP || c.flags[DAY] !== c.day || kuramaRoomDone(c)) return;
  const mode = c.flags[MODE], matches = c.flags[MATCHES];
  if (mode !== 'escuta' && (mode !== 'veu' || !kuramaRoomAdvanced(c))) return;
  const total = KURAMA_ROOM_COSTS[mode].rounds;
  if (typeof matches !== 'number' || !Number.isInteger(matches) || matches < 0 || matches > total) return;
  return { mode, matches, total, round: roundFor(c, matches, mode),
    target: matches === total ? KURAMA_ROOM_BOOK : KURAMA_ROOM_BELLS };
}

export function startKuramaRoom(c: Campaign, mode: Mode) {
  const cost = KURAMA_ROOM_COSTS[mode];
  if (!near(c, KURAMA_ROOM_BOOK) || !kuramaRoomKurenai(c) || kuramaRoomDone(c) || kuramaRoomTrial(c)
    || c.actions < 1 || c.chakra < cost.chakra || c.stamina < cost.stamina || (mode === 'veu' && !kuramaRoomAdvanced(c))) return false;
  c.flags[DAY] = c.day;
  c.flags[MODE] = mode;
  c.flags[MATCHES] = 0;
  return true;
}

export function stopKuramaRoom(c: Campaign) {
  if (c.flags[DAY] === undefined) return false;
  delete c.flags[DAY];
  delete c.flags[MODE];
  delete c.flags[MATCHES];
  return true;
}

export function recordKuramaRoomRound(c: Campaign, source: number) {
  const trial = kuramaRoomTrial(c);
  if (!trial || trial.matches >= trial.total || !near(c, KURAMA_ROOM_BELLS) || c.actions < 1
    || !kuramaRoomKurenai(c) || source !== trial.round.source) return false;
  c.flags[MATCHES] = trial.matches + 1;
  return true;
}

export function finishKuramaRoom(c: Campaign) {
  const trial = kuramaRoomTrial(c);
  if (!trial || trial.matches !== trial.total || !near(c, KURAMA_ROOM_BOOK) || !kuramaRoomKurenai(c) || c.actions < 1) return;
  const cost = KURAMA_ROOM_COSTS[trial.mode];
  if (c.chakra < cost.chakra || c.stamina < cost.stamina) return;
  c.chakra -= cost.chakra;
  c.stamina -= cost.stamina;
  train(c, trial.mode === 'veu' ? 'Genjutsu' : 'Percepção', .7);
  const mastery = trial.mode === 'veu' ? practice(c, KURAMA_VEIL, 9) : 0;
  c.flags[DONE] = c.day;
  stopKuramaRoom(c);
  addLog(c, 'Separou as sinetas reais dos reflexos na Sala dos Ecos.');
  return { mastery, nightfall: spendAction(c) };
}
