export const SEAL_ROOM_MAP = 'sala-selos';
export const SEAL_ROOM_NAME = 'Sala dos Selos';
export const SEAL_ROOM_DOOR = { id: 'torre-sala-selos', x: 49, y: 226, r: 17, label: SEAL_ROOM_NAME };
export const SEAL_ROOM_TOWER = { x: 74, y: 227, dir: 'right' } as const;
export const SEAL_ROOM_ENTRY = { x: 226, y: 255, dir: 'up' } as const;
export const SEAL_ROOM_EXIT = { x: 203, y: 273, w: 46, h: 17 };
export const SEAL_ROOM_INDEX = { id: 'sala-selos-registro', x: 127, y: 145, r: 18, label: 'Catálogo de moldes' };
export const SEAL_ROOM_TRACE = { id: 'sala-selos-tracado', x: 243, y: 176, r: 18, label: 'Mesa de traçado' };
export const SEAL_ROOM_CASE = { id: 'sala-selos-caixa', x: 346, y: 208, r: 18, label: 'Caixa de aferição' };

export const SEAL_ROOM_MODES = {
  conservacao: { title: 'Selagem de conservação', chakra: 3, seals: 3, seconds: 4.4, pass: .65, training: .7, mastery: 0 },
  restauro: { title: 'Restauro da espiral', chakra: 5, seals: 4, seconds: 3.8, pass: .75, training: 1.1, mastery: 8 },
} as const;
export type SealRoomMode = keyof typeof SEAL_ROOM_MODES;

export const SEAL_ROOM_MOLDS = {
  anel: { label: 'Anel contínuo', description: 'O anel fecha a borda por inteiro e mantém o papel seco.' },
  intervalos: { label: 'Traços com intervalos', description: 'Os intervalos deixam o chakra em excesso sair pelas bordas.' },
} as const;
export type SealRoomMold = keyof typeof SEAL_ROOM_MOLDS;
