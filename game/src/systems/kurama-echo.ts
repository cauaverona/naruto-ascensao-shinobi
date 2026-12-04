import type { MapId } from '../data/characters';
import { KURAMA_VEIL } from '../data/clan-techniques';
import { JUTSUS } from '../data/jutsus';
import { KURAMA_PROBES, KURAMA_SOURCES, kuramaKnotsLabel, type KuramaProbe } from '../data/kurama-echo';
import { addLog, type Campaign } from '../state/campaign';
import { geninStage } from './genin';
import { woodsPatrolClosed } from './konoha-forest';
import { advanceLocalMission, canAdvanceLocalMission, localMissionState } from './local-missions';
import { practice } from './progression';
import { bond } from './relations';
import { woodsSearch } from './woods-search';

export const KURAMA_ECHO_COST = JUTSUS[KURAMA_VEIL].chakraCost;
export const KURAMA_ECHO_REWARD = { xp: 75, ryo: 55 };

export const KURAMA_ECHO = {
  key: 'missao-kurama-o-eco-na-trilha',
  title: 'O eco na trilha',
  offerMap: 'campo',
  steps: [
    { id: 'escuta', label: 'Aplique o Véu dos Sentidos nos dois marcos de escuta da Floresta de Konoha.', map: 'bosque' },
    { id: 'origem', label: 'Compare as duas anotações no Diário e confira a estaca que reúne as marcas.', map: 'bosque' },
    { id: 'relato', label: 'Leve a sineta a Kurenai no Campo de Treino à tarde.', map: 'campo' },
  ],
  eligible: (c: Campaign) => c.era === 'classico' && c.profile.clan === 'Kurama'
    && Object.hasOwn(c.jutsus, KURAMA_VEIL) && geninStage(c) === 'concluida',
  suspended: (c: Campaign) => woodsPatrolClosed(c) || woodsSearch(c) === 'escolta',
  reward: { ryo: KURAMA_ECHO_REWARD.ryo, items: {} },
} as const;

export function kuramaEchoStage(c: Campaign) {
  if (KURAMA_ECHO.eligible(c)) return localMissionState(c, KURAMA_ECHO);
}

export function offerKuramaEcho(c: Campaign) {
  return c.period === 1 && canAdvanceLocalMission(c, KURAMA_ECHO, undefined);
}

export function startKuramaEcho(c: Campaign) {
  return offerKuramaEcho(c) && advanceLocalMission(c, KURAMA_ECHO, undefined);
}

function near(c: Campaign, { x, y, r }: { x: number; y: number; r: number }) {
  return Math.hypot(c.x - x, c.y - y) < r;
}

function trueSource(c: Campaign) { return KURAMA_SOURCES[c.seed % KURAMA_SOURCES.length]; }

export function kuramaEchoClue(c: Campaign, probe: KuramaProbe) {
  const source = trueSource(c);
  return probe.clue === 'selo'
    ? `Entre as imagens, só o selo de ${source.seal} fica nítido quando o som volta.`
    : `O reflexo da corda se firma. Você distingue ${kuramaKnotsLabel(source)}.`;
}

export function kuramaEchoNotes(c: Campaign) {
  return KURAMA_PROBES.filter(probe => c.flags[probe.id] === true);
}

export function kuramaEchoSpots(c: Campaign, map: MapId) {
  if (map !== 'bosque' || KURAMA_ECHO.suspended(c)) return [];
  const stage = kuramaEchoStage(c);
  if (stage === 'escuta') return KURAMA_PROBES.filter(probe => c.flags[probe.id] !== true);
  if (stage === 'origem') return KURAMA_SOURCES;
  return [];
}

export function listenWithKuramaVeil(c: Campaign, id: string) {
  const probe = KURAMA_PROBES.find(candidate => candidate.id === id);
  if (!probe || c.flags[id] === true || !near(c, probe) || c.chakra < KURAMA_ECHO_COST
    || !canAdvanceLocalMission(c, KURAMA_ECHO, 'escuta')) return false;
  c.flags[id] = true;
  c.chakra -= KURAMA_ECHO_COST;
  if (kuramaEchoNotes(c).length === KURAMA_PROBES.length) advanceLocalMission(c, KURAMA_ECHO, 'escuta');
  return true;
}

export function checkKuramaSource(c: Campaign, id: string) {
  const source = KURAMA_SOURCES.find(candidate => candidate.id === id);
  if (!source || !near(c, source) || !canAdvanceLocalMission(c, KURAMA_ECHO, 'origem')) return;
  if (source.id !== trueSource(c).id) return 'reflexo';
  advanceLocalMission(c, KURAMA_ECHO, 'origem');
  addLog(c, 'Comparou as marcas do eco e recolheu a sineta de treino.');
  return 'sineta';
}

export function finishKuramaEcho(c: Campaign) {
  if (c.period !== 1 || !advanceLocalMission(c, KURAMA_ECHO, 'relato')) return;
  c.xp += KURAMA_ECHO_REWARD.xp;
  bond(c, 'kurenai', { respeito: 3, confianca: 4 }, 'Separou as duas pistas do eco antes de escolher a estaca.');
  return { mastery: practice(c, KURAMA_VEIL, 12) };
}

export function kuramaEchoLabel(c: Campaign) {
  const stage = kuramaEchoStage(c);
  if (!stage) return;
  if (stage === 'concluida') return 'Concluída · Sineta devolvida a Kurenai';
  if (KURAMA_ECHO.suspended(c)) return 'Aguarde a reabertura da trilha da floresta';
  if (stage === 'escuta') return `Marcos de escuta conferidos · ${kuramaEchoNotes(c).length}/${KURAMA_PROBES.length}`;
  return KURAMA_ECHO.steps.find(step => step.id === stage)?.label;
}
