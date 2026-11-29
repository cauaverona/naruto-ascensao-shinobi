import { SUPPORT } from '../data/squad';
import type { Period } from '../data/characters';
import { addLog, type Campaign } from '../state/campaign';
import { narutoSafety } from './akatsuki';
import { geninStage, teamMembers } from './genin';
import { towerFieldArchive } from './hokage-tower';
import { followsRoutine, worldPhase } from './narrative';
import { bond } from './relations';

export const LEGACY_TITLE = 'O Legado dos que Partiram';
export const COVER_TITLE = 'Treino de cobertura';
export const COVER_SCORE = 0.45;

const LEGACY_STEPS = {
  leitura: 'Leia a inscrição no Memorial, no noroeste do Campo de Treino.',
  cobertura: 'Volte a Maki e pratique a retirada em segurança.',
  relato: 'Fale com Maki para registrar o exercício.',
  concluida: 'Concluída · Treino de cobertura liberado com Maki',
} as const;
const LEGACY_KEY = 'memorial-legado';
const ALLY_KEY = 'memorial-apoio';

export function legacyStage(c: Campaign) {
  const value = c.flags[LEGACY_KEY];
  if (typeof value === 'string' && Object.hasOwn(LEGACY_STEPS, value)) return value as keyof typeof LEGACY_STEPS;
}

export function legacyLabel(c: Campaign) {
  const stage = legacyStage(c);
  return stage && LEGACY_STEPS[stage];
}

export function memorialRecords(c: Campaign) {
  return towerFieldArchive(c).filter(report => ['patrulha-ordem', 'evacuacao', 'vale'].includes(report.id));
}

export function memorialOpen(c: Campaign) {
  const phase = worldPhase(c);
  return phase !== 'invasao' && !(phase === 'retorno' && narutoSafety(c) === 'escolta');
}

export function memorialGuidePresent(c: Campaign, period: Period) {
  const stage = legacyStage(c);
  return c.flags['patrulha-concluida'] === true && !!geninStage(c) && c.npcs.maki?.alive
    && memorialOpen(c) && (period !== 2 || !!stage);
}

export function memorialVisitorPresent(c: Campaign, period: Period) {
  const phase = worldPhase(c);
  return period === 0 && c.day % 3 === 0 && geninStage(c) === 'concluida'
    && (phase === 'transicao' || phase === 'posClassico');
}

export function startLegacy(c: Campaign) {
  if (c.map !== 'campo' || !memorialGuidePresent(c, c.period) || legacyStage(c)) return false;
  c.flags[LEGACY_KEY] = 'leitura';
  addLog(c, `Missão local aceita: ${LEGACY_TITLE}.`);
  return true;
}

export function readLegacyStone(c: Campaign) {
  if (c.map !== 'campo' || !memorialOpen(c) || legacyStage(c) !== 'leitura') return false;
  c.flags[LEGACY_KEY] = 'cobertura';
  return true;
}

export function canCoverWith(c: Campaign, id: string) {
  return !!SUPPORT[id] && teamMembers(c).includes(id) && c.npcs[id]?.alive === true
    && followsRoutine(c, id, 'campo', worldPhase(c));
}

export function recordLegacyPractice(c: Campaign, score: number, ally: string) {
  if (c.map !== 'campo' || !memorialGuidePresent(c, c.period) || legacyStage(c) !== 'cobertura'
    || !Number.isFinite(score) || score < COVER_SCORE || score > 1 || (ally && !canCoverWith(c, ally))) return false;
  if (ally) c.flags[ALLY_KEY] = ally;
  c.flags[LEGACY_KEY] = 'relato';
  return true;
}

export function finishLegacy(c: Campaign) {
  if (c.map !== 'campo' || !memorialGuidePresent(c, c.period) || legacyStage(c) !== 'relato') return false;
  c.flags[LEGACY_KEY] = 'concluida';
  c.xp += 50;
  c.reputation += 2;
  const ally = c.flags[ALLY_KEY];
  if (typeof ally === 'string' && c.npcs[ally]?.alive) {
    bond(c, ally, { confianca: 4, respeito: 3 }, 'Manteve a cobertura durante o exercício de retirada no Memorial.');
  }
  addLog(c, `Missão local concluída: ${LEGACY_TITLE} (+50 XP e +2 reputação).`);
  return true;
}