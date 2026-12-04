export const SARUTOBI_POST_MAP = 'posto-sarutobi';
export const SARUTOBI_POST_NAME = 'Posto Sarutobi';
export const SARUTOBI_POST_DOOR = { id: 'torre-posto-sarutobi', label: SARUTOBI_POST_NAME, x: 350, y: 229, r: 17 };
export const SARUTOBI_POST_TOWER = { x: 325, y: 228, dir: 'left' } as const;
export const SARUTOBI_POST_ENTRY = { x: 227, y: 270, dir: 'up' } as const;
export const SARUTOBI_POST_EXIT = { x: 204, y: 288, w: 46, h: 13 };
export const SARUTOBI_POST_HOUSE = { x: 230, y: 147, w: 84, h: 104 };
export const SARUTOBI_POST_WALL = { x: 194, y: 111, w: 72, h: 34 };
export const SARUTOBI_POST_BOOK = { id: 'posto-sarutobi-livro', label: 'Livro de turnos', x: 134, y: 178, r: 18 };
export const SARUTOBI_POST_LENS = { id: 'posto-sarutobi-observar', label: 'Mirante da ronda', x: 307, y: 139, r: 19 };
export const SARUTOBI_POST_REPLY = { id: 'posto-sarutobi-resposta', label: 'Braseiro de resposta', x: 346, y: 218, r: 19 };
export const SARUTOBI_POST_ASUMA = { map: SARUTOBI_POST_MAP, x: 182, y: 162, dir: 'down' } as const;

export type SarutobiPostMode = 'lanterna' | 'brasa';
