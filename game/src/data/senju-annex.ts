export const SENJU_ANNEX_MAP = 'anexo-senju';
export const SENJU_ANNEX_NAME = 'Anexo Senju';
export const SENJU_ANNEX_DOOR = { id: 'hospital-anexo-senju', label: SENJU_ANNEX_NAME, x: 349, y: 193, r: 18 };
export const SENJU_ANNEX_HOSPITAL = { x: 324, y: 195, dir: 'left' } as const;
export const SENJU_ANNEX_ENTRY = { x: 226, y: 250, dir: 'up' } as const;
export const SENJU_ANNEX_EXIT = { x: 203, y: 270, w: 46, h: 14 };
export const SENJU_ANNEX_REGISTER = { id: 'anexo-senju-livro', label: 'Livro de reposição', x: 117, y: 183, r: 20 };
export const SENJU_ANNEX_PACK = { id: 'anexo-senju-embalagem', label: 'Bancada de conferência', x: 226, y: 170, r: 19 };

export const SENJU_ANNEX_SHELVES = {
  linho: { id: 'anexo-senju-linho', label: 'Prateleira de panos limpos', x: 148, y: 123, r: 17 },
  kits: { id: 'anexo-senju-kits', label: 'Prateleira de kits lacrados', x: 305, y: 123, r: 17 },
  reserva: { id: 'anexo-senju-reserva', label: 'Reserva da ronda', x: 345, y: 192, r: 18 },
} as const;
export type SenjuStock = keyof typeof SENJU_ANNEX_SHELVES;

export const SENJU_PACKAGES = {
  cesto: { id: 'cesto', label: 'Cesto forrado' },
  caixa: { id: 'caixa', label: 'Caixa com fechos' },
} as const;
export type SenjuPackage = keyof typeof SENJU_PACKAGES;

export const SENJU_ANNEX_REQUESTS = {
  leitos: { title: 'Roupa dos leitos', note: 'Os leitos de observação precisam de panos limpos. Use o cesto forrado para manter as dobras em ordem.',
    stock: 'linho', package: 'cesto', stamina: 5, speed: .88, training: .7, mastery: 0 },
  plantao: { title: 'Kits do plantão', note: 'O plantão pediu kits lacrados. Confira os lacres e use a caixa com fechos para que os kits não saiam do lugar.',
    stock: 'kits', package: 'caixa', stamina: 5, speed: .88, training: .7, mastery: 0 },
  ronda: { title: 'Reserva da ronda', note: 'Kaede separou pacotes marcados pela ronda para o próximo turno. Pegue-os na reserva e leve-os na caixa com fechos.',
    stock: 'reserva', package: 'caixa', stamina: 8, speed: .74, training: .9, mastery: 8 },
} as const;
export type SenjuRequest = keyof typeof SENJU_ANNEX_REQUESTS;
