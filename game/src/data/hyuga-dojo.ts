export const HYUGA_DOJO_NAME = 'Dojô Hyūga';
export const HYUGA_DOJO_SIZE = { w: 432, h: 252 };
export const HYUGA_DOJO_DOOR = { id: 'dojo-hyuga-entrada', label: HYUGA_DOJO_NAME, x: 807, y: 444, r: 20 };
export const HYUGA_DOJO_STREET = { x: 807, y: 458, dir: 'down' } as const;
export const HYUGA_DOJO_ENTRY = { x: 216, y: 224, dir: 'up' } as const;
export const HYUGA_DOJO_EXIT = { x: 188, y: 238, w: 56, h: 10 };
export const HYUGA_DOJO_BOUNDS = { x: 34, y: 85, w: 364, h: 162 };
export const HYUGA_NEJI_POST = { map: 'dojo-hyuga', x: 282, y: 124, dir: 'down' } as const;
export const HYUGA_HINATA_POST = { map: 'dojo-hyuga', x: 144, y: 124, dir: 'down' } as const;
export const HYUGA_DOJO_TARGET = { id: 'dojo-hyuga-alvo', label: 'Alvo de precisão', x: 216, y: 143, r: 22 };
export const HYUGA_DOJO_BOARD = { id: 'dojo-hyuga-quadro', label: 'Quadro de treinos', x: 339, y: 187, r: 18 };
export const HYUGA_DOJO_WALLS = [
  { x: 34, y: 85, w: 62, h: 100 },
  { x: 336, y: 85, w: 62, h: 75 },
  { x: 35, y: 188, w: 52, h: 39 },
  { x: 345, y: 207, w: 52, h: 36 },
  { x: 206, y: 117, w: 20, h: 16 },
];
