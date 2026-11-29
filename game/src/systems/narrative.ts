import type { MapId } from '../data/characters';
import type { Campaign } from '../state/campaign';
import { narutoSafety } from './akatsuki';
import { classicChapter } from './classic';
import { geninStage } from './genin';
import { invasionRoute } from './invasion';
import { valleyEnding } from './valley';
import { wavesStage } from './waves';

export const WORLD_PHASE_LABELS = {
  academia: 'Academia Ninja',
  graduacao: 'Graduação e formação de equipe',
  missoes: 'Primeiras missões da equipe',
  ondas: 'Escolta ao País das Ondas',
  exame: 'Exame Chūnin',
  invasao: 'Alarme em Konoha',
  transicao: 'Konoha após a invasão',
  tsunade: 'Busca por Tsunade',
  retorno: 'Regresso a Konoha',
  fuga: 'Equipe em prontidão',
  resgate: 'Busca em andamento',
  vale: 'Missão no Vale do Fim',
  posClassico: 'Após a missão do Vale',
} as const;
export type WorldPhase = keyof typeof WORLD_PHASE_LABELS;

const CHAPTER_PHASES: Readonly<Partial<Record<string, WorldPhase>>> = {
  barco: 'ondas', haku: 'ondas', zabuza: 'ondas',
  inscricao: 'exame', escrita: 'exame', ceu: 'exame', terra: 'exame', torre: 'exame',
  preliminar: 'exame', final: 'exame',
  invasao: 'invasao', gaara: 'transicao', tsunade: 'tsunade', akatsuki: 'retorno',
  vale: 'vale',
};

/** Projeta a fase dos marcos salvos. O dia e o XP podem avançar independentemente da história. */
export function worldPhase(c: Campaign): WorldPhase {
  if (valleyEnding(c)) return 'posClassico';
  const chapter = classicChapter(c);
  if (chapter?.id === 'som') return c.flags['resgate-equipe'] ? 'resgate' : 'fuga';
  const chapterPhase = chapter && CHAPTER_PHASES[chapter.id];
  if (chapterPhase) return chapterPhase;
  const stage = geninStage(c);
  if (!stage) return c.rank === 'Estudante da Academia' ? 'academia' : 'graduacao';
  if (stage === 'encontro' || stage === 'sinos') return 'graduacao';
  const waves = wavesStage(c);
  return waves && waves !== 'partida' ? 'ondas' : 'missoes';
}

/** Decide se a rotina comum aparece. Encontros narrativos têm suas próprias posições. */
export function followsRoutine(c: Campaign, npc: string, map: MapId, phase: WorldPhase): boolean {
  if (c.npcs[npc]?.alive === false) return false;
  if (npc === 'sasuke') {
    return phase !== 'fuga' && phase !== 'resgate' && phase !== 'vale' && valleyEnding(c) !== 'partiu';
  }
  if (npc === 'naruto' && phase === 'retorno') return map !== 'rua' && narutoSafety(c) === 'aguardando';
  return true;
}

export function ichirakuService(c: Campaign): 'preparo' | 'normal' | 'evacuacao' {
  if (worldPhase(c) === 'invasao' && invasionRoute(c)) return 'evacuacao';
  return c.period === 0 ? 'preparo' : 'normal';
}
