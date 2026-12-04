export const KAGUYA_DRILL_MAP = 'sala-resgate';
export const KAGUYA_DRILL_NAME = 'Sala de Resgate';
export const KAGUYA_DRILL_DOOR = { id: 'hospital-sala-resgate', label: KAGUYA_DRILL_NAME, x: 52, y: 184, r: 18 };
export const KAGUYA_DRILL_HOSPITAL = { x: 76, y: 185, dir: 'right' } as const;
export const KAGUYA_DRILL_ENTRY = { x: 183, y: 222, dir: 'up' } as const;
export const KAGUYA_DRILL_EXIT = { x: 160, y: 239, w: 46, h: 14 };

export const KAGUYA_DRILL_RACK = { id: 'kaguya-treino-escora', label: 'Bancada de escoramento', x: 108, y: 165, r: 18 };
export const KAGUYA_DRILL_REST = { id: 'kaguya-treino-entrega', label: 'Suporte da maca de treino', x: 258, y: 165, r: 18 };

export const BRACE_OPTIONS = [
  { id: 'esquerda', label: 'Apoiar à esquerda', sub: 'Lado esquerdo mais baixo' },
  { id: 'centro', label: 'Apoiar no centro', sub: 'Maca nivelada' },
  { id: 'direita', label: 'Apoiar à direita', sub: 'Lado direito mais baixo' },
] as const;
export type BraceSide = typeof BRACE_OPTIONS[number]['id'];
export type BraceLoad = readonly [left: number, right: number];

export function braceSide([left, right]: BraceLoad): BraceSide {
  return left > right ? 'esquerda' : left < right ? 'direita' : 'centro';
}
