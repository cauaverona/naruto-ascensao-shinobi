import { insidePolygon } from '../core/geometry';

export const CISTERN_NAME = 'Cisterna da patrulha';
export const CISTERN_SIZE = { w: 368, h: 248 };
export const CISTERN_MOUTH = { id: 'bosque-cisterna', x: 270, y: 151, r: 17, label: 'Passagem entre as pedras' };
export const CISTERN_RETURN = { x: 269, y: 163, dir: 'down' } as const;
export const CISTERN_ENTRY = { x: 183, y: 221, dir: 'up' } as const;
export const CISTERN_EXIT = { x: 164, y: 233, w: 40, h: 11 };
export const CISTERN_DRAIN = { id: 'cisterna-dreno', x: 85, y: 178, r: 19, label: 'Comporta de alívio' };
export const CISTERN_WHEEL = { id: 'cisterna-roda', x: 281, y: 174, r: 19, label: 'Volante da galeria' };
export const CISTERN_TABLET = { id: 'cisterna-placa', x: 179, y: 188, r: 18, label: 'Placa de manutenção' };
export const CISTERN_RECORD = { id: 'cisterna-registro', x: 127, y: 87, r: 20, label: 'Prateleira de registros' };
export const CISTERN_REST = { id: 'cisterna-descanso', x: 238, y: 88, r: 20, label: 'Banco seco' };
export const HOZUKI_SLIT = { id: 'hozuki-fresta', x: 183, y: 160, r: 16, label: 'Fresta da comporta' };
export const HOZUKI_GALLERY = { id: 'hozuki-galeria', x: 183, y: 91, r: 16, label: 'Nicho da galeria' };
export const HOZUKI_CYLINDER_NOTE = 'Há três ondas gravadas no fecho. A cera está intacta e a marca da água cobre parte do desenho.';

export const CISTERN_CROSSING = { x: 165, y: 115, w: 37, h: 36 };

export const CISTERN_HALL = [
  [164, 248], [164, 224], [121, 219], [74, 211], [43, 191], [36, 169], [50, 147],
  [85, 140], [112, 141], [145, 148], [227, 148], [260, 140], [302, 139], [326, 151],
  [341, 171], [330, 196], [304, 208], [269, 214], [205, 224], [205, 248],
];
export const CISTERN_GALLERY = [
  [91, 115], [96, 83], [121, 65], [157, 60], [196, 63], [231, 61],
  [268, 72], [284, 94], [282, 116], [239, 123], [130, 122],
];
export const CISTERN_POOL = [
  [45, 147], [54, 132], [82, 119], [107, 106], [152, 110], [184, 116],
  [215, 110], [258, 110], [295, 120], [322, 133], [331, 153], [297, 146],
  [260, 150], [229, 151], [145, 151], [111, 145], [83, 145],
];

export function onCisternCrossing(x: number, y: number) {
  const step = CISTERN_CROSSING;
  return x >= step.x && x <= step.x + step.w && y >= step.y && y <= step.y + step.h;
}

export function onCisternFloor(x: number, y: number, drained: boolean) {
  return insidePolygon(x, y, CISTERN_HALL)
    || (drained && (insidePolygon(x, y, CISTERN_GALLERY) || onCisternCrossing(x, y)));
}
