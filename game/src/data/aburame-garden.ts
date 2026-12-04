export const ABURAME_GARDEN_MAP = 'horto-aburame';
export const ABURAME_GARDEN_NAME = 'Horto Aburame';
export const ABURAME_GARDEN_DOOR = { id: 'entrada-horto-aburame', x: 84, y: 202, r: 17, label: ABURAME_GARDEN_NAME };
export const ABURAME_GARDEN_WOODS = { x: 61, y: 204, dir: 'left' } as const;
export const ABURAME_GARDEN_ENTRY = { x: 225, y: 270, dir: 'up' } as const;
export const ABURAME_GARDEN_EXIT = { x: 202, y: 287, w: 46, h: 15 };
export const ABURAME_WORKSHOP = { x: 225, y: 140, w: 112, h: 72 };
export const ABURAME_WORKSHOP_WALL = { x: 181, y: 110, w: 88, h: 30 };
export const ABURAME_GARDEN_DESK = { id: 'horto-aburame-bancada', x: 225, y: 154, r: 17, label: 'Bancada de Shino' };
export const ABURAME_GARDEN_SHINO = { map: ABURAME_GARDEN_MAP, x: 282, y: 145, dir: 'down' } as const;
export const ABURAME_GARDEN_RETURN = { id: 'horto-aburame-retorno', x: 225, y: 222, r: 17, label: 'Pedra de pouso' };
export const ABURAME_GARDEN_LANES = {
  oeste: { id: 'horto-aburame-trelica', x: 111, y: 170, r: 18, label: 'Treliça · Anteparo a oeste' },
  leste: { id: 'horto-aburame-bambu', x: 340, y: 169, r: 18, label: 'Cerca de bambu · Anteparo a leste' },
} as const;
export type GardenLane = keyof typeof ABURAME_GARDEN_LANES;
