import { insidePolygon } from '../core/geometry';

export const WOODS_SIZE = { w: 688, h: 416 };
export const WOODS_NAME = 'Floresta de Konoha';
export const WOODS_ENTRY = { x: 36, y: 202, dir: 'right' } as const;
export const WOODS_EXIT = { x: 8, y: 186, w: 14, h: 32 };
export const WOODS_FIELD_EXIT = { x: 30, y: 222, w: 13, h: 32 };
export const WOODS_FIELD_RETURN = { x: 60, y: 237, dir: 'right' } as const;
export const WOODS_TENTEN = { map: 'bosque', x: 314, y: 209, dir: 'down' } as const;
export const TRACKING_GLADE = { id: 'bosque-rastreio', x: 234, y: 216, r: 23, label: 'Clareira de rastreio' };
export const RANGER_SHELTER = { id: 'bosque-abrigo', x: 590, y: 149, r: 24, label: 'Abrigo dos guardas' };
export const WOODS_BOUNDS = { x: 10, y: 46, w: 661, h: 326 };

export const WOODS_HERBS = [
  { id: 'bosque-orvalho', x: 284, y: 69, r: 21, label: 'Folha-de-orvalho', clue: 'Nervuras prateadas e borda redonda.',
    wrong: 'Pegar a folha de ponta fina', right: 'Colher a folha de borda redonda' },
  { id: 'bosque-cedro', x: 552, y: 310, r: 23, label: 'Cedro-manso', clue: 'A casca caída tem listras claras.',
    wrong: 'Arrancar a casca do tronco', right: 'Recolher a casca caída' },
] as const;
export type WoodsHerb = typeof WOODS_HERBS[number]['id'];

export const SUPPLY_MARK = { id: 'bosque-reserva-marca', x: 209, y: 302, r: 18, label: 'Marco gasto da ronda', kind: 'marca' } as const;
export const SUPPLY_CACHE = { id: 'bosque-reserva-caixa', x: 659, y: 133, r: 20, label: 'Caixa da patrulha', kind: 'caixa' } as const;
export const RESIN_SITES = [
  { id: 'bosque-resina-norte', x: 322, y: 85, r: 18, label: 'Casca âmbar na margem norte', kind: 'resina' },
  { id: 'bosque-resina-leste', x: 595, y: 246, r: 18, label: 'Resina no cedro da encosta', kind: 'resina' },
] as const;
export type WoodsSupplySpot = typeof SUPPLY_MARK | typeof SUPPLY_CACHE | typeof RESIN_SITES[number];

type Point = readonly [number, number];
type Polygon = readonly Point[];
export const WOODS_TRAILS: readonly Polygon[] = [
  [[0, 188], [48, 191], [93, 185], [122, 180], [147, 184], [166, 203], [172, 218], [149, 228],
    [122, 218], [91, 213], [46, 217], [0, 216]],
  [[101, 196], [124, 171], [143, 147], [168, 121], [194, 92], [220, 69], [243, 59], [276, 54],
    [307, 55], [331, 66], [347, 82], [367, 104], [388, 106], [397, 124], [378, 129], [352, 122],
    [333, 104], [314, 87], [289, 77], [264, 79], [242, 89], [220, 100], [200, 121], [178, 144],
    [158, 164], [142, 187], [133, 204]],
  [[105, 195], [140, 202], [159, 223], [170, 253], [184, 275], [211, 293], [251, 305], [281, 309],
    [327, 308], [359, 306], [393, 303], [397, 325], [370, 333], [334, 335], [302, 339], [270, 337],
    [233, 327], [201, 313], [177, 298], [164, 288], [151, 268], [141, 244], [132, 226], [116, 213]],
  [[135, 191], [161, 194], [178, 205], [196, 193], [214, 170], [231, 154], [254, 139], [292, 142],
    [313, 151], [331, 165], [347, 184], [354, 209], [343, 230], [340, 250], [326, 270], [300, 281],
    [274, 285], [254, 272], [235, 261], [213, 252], [192, 238], [161, 224], [143, 215]],
  [[451, 110], [477, 102], [514, 102], [536, 114], [544, 131], [553, 141], [577, 140], [612, 140],
    [639, 142], [650, 128], [658, 112], [668, 114], [677, 127], [667, 150], [648, 174], [636, 200],
    [625, 220], [614, 240], [596, 265], [588, 280], [573, 304], [551, 325], [519, 331], [490, 329],
    [457, 330], [451, 308], [477, 303], [502, 298], [524, 291], [542, 276], [553, 259], [568, 239],
    [581, 219], [593, 199], [596, 181], [575, 174], [550, 169], [522, 153], [504, 134], [487, 126],
    [454, 129]],
];
export const WOODS_WATER: Polygon = [
  [383, 0], [458, 0], [460, 38], [441, 75], [439, 96], [461, 130], [460, 153], [459, 190], [477, 221],
  [482, 244], [459, 273], [457, 303], [473, 339], [473, 370], [482, 416],
  [397, 416], [383, 386], [394, 355], [387, 330], [384, 302], [377, 281], [393, 255], [388, 226],
  [370, 204], [376, 169], [392, 146], [382, 130], [389, 102], [397, 81], [391, 63], [371, 38],
];
export const WOODS_BRIDGES = [{ x: 381, y: 111, w: 82, h: 19 }, { x: 382, y: 305, w: 94, h: 23 }] as const;
export const SHELTER_WALL = { x: 550, y: 109, w: 79, h: 30 };

export function onWoodsBridge(x: number, y: number) {
  return WOODS_BRIDGES.some(b => x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h);
}
export function onWoodsFloor(x: number, y: number) {
  return onWoodsBridge(x, y) || WOODS_TRAILS.some(trail => insidePolygon(x, y, trail));
}

export function woodsRecoveryPoint(x: number, y: number, canStand: (x: number, y: number) => boolean) {
  for (let radius = 2; radius <= 66; radius += 2) {
    for (let sector = 0; sector < 16; sector++) {
      const angle = sector * Math.PI / 8;
      const point = { x: Math.round(x + Math.cos(angle) * radius), y: Math.round(y + Math.sin(angle) * radius) };
      if (canStand(point.x, point.y)) return point;
    }
  }
  return WOODS_ENTRY;
}
