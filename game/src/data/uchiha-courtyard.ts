export const UCHIHA_COURT_MAP = 'patio-uchiha';
export const UCHIHA_COURT_NAME = 'Pátio do Leque';
export const UCHIHA_COURT_DOOR = { id: 'entrada-patio-uchiha', label: UCHIHA_COURT_NAME, x: 78, y: 277, r: 18 };
export const UCHIHA_COURT_STREET = { x: 105, y: 276, dir: 'right' } as const;
export const UCHIHA_COURT_ENTRY = { x: 225, y: 265, dir: 'up' } as const;
export const UCHIHA_COURT_EXIT = { x: 203, y: 285, w: 44, h: 16 };
export const UCHIHA_COURT_HOUSE = { x: 225, y: 139, w: 126, h: 82 };
export const UCHIHA_COURT_WALL = { x: 171, y: 107, w: 108, h: 33 };
export const UCHIHA_COURT_DESK = { id: 'patio-uchiha-registro', label: 'Mesa de vigília', x: 225, y: 156, r: 19 };
export const UCHIHA_COURT_BOARD = { id: 'patio-uchiha-painel', label: 'Painel de avisos da ronda', x: 316, y: 233, r: 19 };
export const UCHIHA_LANTERNS = [
  { id: 'patio-uchiha-bordo', label: 'Lanterna do bordo', x: 108, y: 173, r: 17 },
  { id: 'patio-uchiha-poco', label: 'Lanterna do poço', x: 342, y: 176, r: 17 },
  { id: 'patio-uchiha-portao', label: 'Lanterna do portão', x: 197, y: 225, r: 17 },
] as const;
export type UchihaLantern = typeof UCHIHA_LANTERNS[number];
