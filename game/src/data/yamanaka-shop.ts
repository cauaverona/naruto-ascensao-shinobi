export const YAMANAKA_SHOP = { id: 'floricultura-yamanaka', x: 760, y: 217, r: 18, label: 'Floricultura Yamanaka' };
export const YAMANAKA_INO = { map: 'rua', x: 747, y: 207, dir: 'down' } as const;
export const YAMANAKA_TABLE = { id: 'floricultura-arranjos', x: 791, y: 216, r: 16, label: 'Mesa de arranjos da floricultura' };
export const YAMANAKA_TABLE_WALL = { x: YAMANAKA_TABLE.x - 9, y: 202, w: 18, h: 5 };

export const BOUQUETS = {
  hospital: {
    recipient: 'Hospital de Konoha', map: 'hospital',
    spot: { id: 'floricultura-entrega-hospital', x: 162, y: 194, r: 15, label: 'Bandeja de flores da recepção' },
    request: 'Kaede pediu flores claras de aroma suave para a recepção. A água da viagem precisa ficar longe dos prontuários.',
    flower: 'claras', package: 'caixa',
    receipt: 'Kaede deixa as flores na recepção. A caixa mantém a água longe dos prontuários.',
  },
  memorial: {
    recipient: 'Memorial de Konoha', map: 'campo',
    spot: { id: 'floricultura-entrega-memorial', x: 170, y: 187, r: 15, label: 'Suporte de flores do Memorial' },
    request: 'A guarda pediu ramos roxos firmes para o Memorial. O arranjo vai ficar ao relento e precisa ser amarrado ao suporte.',
    flower: 'ramos', package: 'cordao',
    receipt: 'Você prende os ramos no suporte. A fita roxa permanece visível mesmo com o vento entre as árvores.',
  },
} as const;
export type BouquetOrder = keyof typeof BOUQUETS;

export const BOUQUET_FLOWERS = [
  { id: 'claras', label: 'Flores claras de aroma suave' },
  { id: 'ramos', label: 'Ramos roxos de haste firme' },
];
export const BOUQUET_PACKAGES = [
  { id: 'caixa', label: 'Caixa com forro impermeável' },
  { id: 'cordao', label: 'Cordão para prender no suporte' },
];
