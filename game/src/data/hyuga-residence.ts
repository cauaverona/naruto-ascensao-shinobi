import { HYUGA_DOJO_BOUNDS, HYUGA_DOJO_SIZE } from './hyuga-dojo';

export const HYUGA_WING = { x: 398, courtyard: 418, gate: 504, hall: 526, east: 631 };
export const HYUGA_RESIDENCE_SIZE = { w: 648, h: HYUGA_DOJO_SIZE.h };
export const HYUGA_RESIDENCE_BOUNDS = { ...HYUGA_DOJO_BOUNDS, w: HYUGA_WING.east - HYUGA_DOJO_BOUNDS.x };
export const HYUGA_HOST = { id: 'hyuga-sayo', label: 'Sayo · Residência Hyūga', x: 455, y: 169, r: 18 };
export const HYUGA_GATE = { id: 'hyuga-residencia-porta', label: 'Entrada da sala da família', x: 495, y: 183, r: 14 };
export const HYUGA_HOST_FEET = { x: HYUGA_HOST.x, y: 153 };
export const HYUGA_FLOOR_MARKS = { id: 'hyuga-residencia-passos', label: 'Faixas de treino no assoalho', x: 567, y: 183, r: 20 };
export const HYUGA_FAMILY_NOTES = { id: 'hyuga-residencia-caderno', label: 'Caderno da família', x: 590, y: 133, r: 15 };
export const HYUGA_RESIDENCE_WALLS = [
  { x: HYUGA_HOST_FEET.x - 8, y: HYUGA_HOST_FEET.y - 3, w: 16, h: 6 },
  { x: HYUGA_FAMILY_NOTES.x - 15, y: HYUGA_FAMILY_NOTES.y - 14, w: 30, h: 10 },
];

export function onHyugaResidenceFloor(x: number, y: number, hasHallAccess: boolean) {
  if (x <= HYUGA_WING.x) return true;
  if (x < HYUGA_WING.courtyard) return y >= 168 && y <= 201;
  if (x < HYUGA_WING.gate) return y >= 150 && y <= 221;
  if (!hasHallAccess) return false;
  if (x < HYUGA_WING.hall) return y >= 167 && y <= 199;
  return x <= HYUGA_WING.east && y >= 113 && y <= 221;
}
