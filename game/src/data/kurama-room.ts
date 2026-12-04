export const KURAMA_ROOM_MAP = 'sala-ecos';
export const KURAMA_ROOM_NAME = 'Sala dos Ecos';
export const KURAMA_ROOM_DOOR = { id: 'torre-sala-ecos', label: KURAMA_ROOM_NAME, x: 54, y: 155, r: 18 };
export const KURAMA_ROOM_TOWER = { x: 77, y: 157, dir: 'right' } as const;
export const KURAMA_ROOM_ENTRY = { x: 195, y: 229, dir: 'up' } as const;
export const KURAMA_ROOM_EXIT = { x: 172, y: 247, w: 46, h: 13 };
export const KURAMA_ROOM_BOOK = { id: 'sala-ecos-caderno', label: 'Caderno das sinetas', x: 106, y: 186, r: 18 };
export const KURAMA_ROOM_BELLS = { id: 'sala-ecos-sinetas', label: 'Sinetas da sala', x: 196, y: 139, r: 20 };
export const KURAMA_ROOM_KURENAI = { map: KURAMA_ROOM_MAP, x: 303, y: 161, dir: 'down' } as const;

export const ECHO_RHYTHMS = [
  { name: 'Um toque', offsets: [0] },
  { name: 'Toques juntos', offsets: [0, .12] },
  { name: 'Toques espaçados', offsets: [0, .28] },
] as const;

export const ECHO_TONES = [
  { name: 'Grave', hz: 410, color: '#d1b989' },
  { name: 'Médio', hz: 570, color: '#a6cdba' },
  { name: 'Agudo', hz: 790, color: '#bfb8e1' },
] as const;

export interface BellSound { rhythm: number; tone: number }
export interface EchoRound {
  start: BellSound[];
  reply: BellSound[];
  source: number;
}
