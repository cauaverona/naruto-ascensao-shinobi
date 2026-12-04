export const INUZUKA_YARD_MAP = 'canil-inuzuka';
export const INUZUKA_YARD_NAME = 'Canil Inuzuka';
export const INUZUKA_YARD_DOOR = { id: 'entrada-canil-inuzuka', x: 856, y: 264, r: 20, label: INUZUKA_YARD_NAME };
export const INUZUKA_YARD_STREET = { x: 826, y: 264, dir: 'left' } as const;
export const INUZUKA_YARD_ENTRY = { x: 66, y: 203, dir: 'right' } as const;
export const INUZUKA_YARD_EXIT = { x: 28, y: 181, w: 19, h: 45 };
export const INUZUKA_KENNEL = { x: 255, y: 144, w: 108, h: 70 };
export const INUZUKA_KENNEL_WALL = { x: 210, y: 114, w: 90, h: 31 };
export const INUZUKA_SCENT_BOARD = { id: 'canil-inuzuka-quadro', x: 255, y: 162, r: 19, label: 'Mesa de amostras' };
export const INUZUKA_COACH = { map: INUZUKA_YARD_MAP, x: 318, y: 147, dir: 'down' } as const;
export const INUZUKA_SCENT_STATIONS = [
  { id: 'canil-inuzuka-cedro', x: 154, y: 118, r: 17, label: 'Cesto junto ao cedro', direction: 'ao noroeste' },
  { id: 'canil-inuzuka-bebedouro', x: 367, y: 216, r: 17, label: 'Caixa junto ao bebedouro', direction: 'ao sudeste' },
] as const;
export type InuzukaScentStation = typeof INUZUKA_SCENT_STATIONS[number];
