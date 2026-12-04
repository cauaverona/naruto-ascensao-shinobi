export const AKIMICHI_PAVILION_TITLE = 'Pavilhão Akimichi';
export const AKIMICHI_PATIO_MAP = 'patio-akimichi';
export const AKIMICHI_PATIO_NAME = 'Pátio Akimichi';
export const AKIMICHI_PATIO_DOOR = { id: 'entrada-patio-akimichi', x: 203, y: 324, r: 19, label: AKIMICHI_PATIO_NAME };
export const AKIMICHI_PATIO_STREET = { x: 203, y: 307, dir: 'up' } as const;
export const AKIMICHI_PATIO_ENTRY = { x: 240, y: 248, dir: 'up' } as const;
export const AKIMICHI_PATIO_EXIT = { x: 218, y: 271, w: 44, h: 13 };
export const AKIMICHI_PAVILION = { id: 'pavilhao-akimichi', x: 178, y: 151, r: 19, label: AKIMICHI_PAVILION_TITLE };
export const AKIMICHI_PAVILION_SPRITE = { w: 84, h: 55, base: 137 };
export const AKIMICHI_PAVILION_WALL = { x: 145, y: 117, w: 66, h: 20 };
export const AKIMICHI_COACH_POST = { map: AKIMICHI_PATIO_MAP, x: 225, y: 143, dir: 'down' } as const;
export const AKIMICHI_CARGO_POSTS = {
  ida: { id: 'pavilhao-akimichi-baliza', x: 309, y: 185, r: 15, label: 'Baliza Akimichi' },
  contorno: { id: 'pavilhao-akimichi-cavalete', x: 326, y: 113, r: 15, label: 'Cavalete de apoio Akimichi' },
} as const;

export const AKIMICHI_LOADS = {
  leve: { label: 'Fardo leve', stamina: 6, speed: .82, strength: 0, strengthXp: 0, staminaXp: .8 },
  reforcado: { label: 'Fardo reforçado', stamina: 10, speed: .66, strength: 6, strengthXp: .75, staminaXp: .65 },
} as const;
export type AkimichiLoad = keyof typeof AKIMICHI_LOADS;
