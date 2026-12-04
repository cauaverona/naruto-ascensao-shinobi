export const YUKI_ROOM_MAP = 'camara-medicoes';
export const YUKI_ROOM_NAME = 'Câmara de Medições';
export const YUKI_ROOM_DOOR = { id: 'sala-selos-camara-medicoes', label: YUKI_ROOM_NAME, x: 51, y: 128, r: 18 };
export const YUKI_ROOM_RETURN = { x: 51, y: 151, dir: 'down' } as const;
export const YUKI_ROOM_ENTRY = { x: 196, y: 226, dir: 'up' } as const;
export const YUKI_ROOM_EXIT = { x: 173, y: 246, w: 46, h: 15 };
export const YUKI_ROOM_BOOK = { id: 'camara-medicoes-livro', label: 'Livro de medições', x: 107, y: 202, r: 19 };
export const YUKI_ROOM_BANK = { id: 'camara-medicoes-apoios', label: 'Apoios da bacia', x: 196, y: 177, r: 19 };
export const YUKI_ROOM_GAUGE = { id: 'camara-medicoes-regua', label: 'Régua de treino', x: 196, y: 91, r: 19 };

export const YUKI_ROOM_WATER = { x: 29, y: 116, w: 334, h: 41 };
export const YUKI_ROOM_LANES = [
  { id: 'baixo', name: 'Apoio baixo', x: 103, color: '#b3c3b1' },
  { id: 'medio', name: 'Apoio médio', x: 196, color: '#d6b884' },
  { id: 'alto', name: 'Apoio alto', x: 289, color: '#c48765' },
] as const;
export type YukiRoomLane = typeof YUKI_ROOM_LANES[number];
export type YukiRoomMode = 'madeira' | 'gelo';

export function yukiRoomWalkable(x: number, y: number, lane?: YukiRoomLane) {
  if (y < YUKI_ROOM_WATER.y || y >= YUKI_ROOM_WATER.y + YUKI_ROOM_WATER.h) return true;
  return !!lane && Math.abs(x - lane.x) <= 15;
}
