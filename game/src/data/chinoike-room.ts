export const CHINOIKE_ROOM_MAP = 'anexo-chapas';
export const CHINOIKE_ROOM_NAME = 'Anexo das Chapas';
export const CHINOIKE_ROOM_DOOR = { id: 'sala-selos-anexo-chapas', label: CHINOIKE_ROOM_NAME, x: 411, y: 128, r: 18 };
export const CHINOIKE_ROOM_RETURN = { x: 411, y: 151, dir: 'down' } as const;
export const CHINOIKE_ROOM_ENTRY = { x: 196, y: 229, dir: 'up' } as const;
export const CHINOIKE_ROOM_EXIT = { x: 173, y: 247, w: 46, h: 13 };
export const CHINOIKE_ROOM_BOOK = { id: 'anexo-chapas-livro', label: 'Livro de cópias', x: 101, y: 185, r: 19 };
export const CHINOIKE_ROOM_PLATE = { id: 'anexo-chapas-chapa', label: 'Mesa de impressão', x: 237, y: 145, r: 20 };

export const PLATE_DIRECTIONS = ['Norte', 'Leste', 'Sul', 'Oeste'] as const;
export type PlateDirection = 0 | 1 | 2 | 3;
export type PlateMode = 'contorno' | 'verso';

export function mirrorPlateMark(direction: PlateDirection): PlateDirection {
  return direction === 1 ? 3 : direction === 3 ? 1 : direction;
}
