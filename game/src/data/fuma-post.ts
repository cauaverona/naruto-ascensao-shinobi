import type { FumaLane } from './fuma-return';

export const FUMA_POST_MAP = 'posto-fuma';
export const FUMA_POST_NAME = 'Posto Fūma';
export const FUMA_POST_DOOR = { id: 'entrada-posto-fuma', label: FUMA_POST_NAME, x: 616, y: 204, r: 17 };
export const FUMA_POST_WOODS = { x: 607, y: 224, dir: 'down' } as const;
export const FUMA_POST_ENTRY = { x: 216, y: 265, dir: 'up' } as const;
export const FUMA_POST_EXIT = { x: 192, y: 284, w: 48, h: 16 };
export const FUMA_POST_TENTEN = { map: FUMA_POST_MAP, x: 132, y: 214, dir: 'down' } as const;
export const FUMA_POST_RACK = { id: 'posto-fuma-bancada', label: 'Bancada de treino', x: 107, y: 202, r: 18 };
export const FUMA_POST_RANGES = [
  { id: 'posto-fuma-cedro', label: 'Pista do Cedro', x: 125, y: 164, r: 18 },
  { id: 'posto-fuma-pedra', label: 'Pista da Pedra', x: 302, y: 164, r: 18 },
] as const;

export function fumaPostLane(index: number, day: number, advanced: boolean): FumaLane {
  return (index + (advanced ? day % 2 : 0)) % 2 ? 'baixa' : 'alta';
}
