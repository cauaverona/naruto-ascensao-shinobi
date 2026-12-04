export type FumaLane = 'alta' | 'baixa';

export const FUMA_STATIONS = [
  {
    id: 'fuma-anel-clareira', stage: 'clareira', x: 253, y: 201, r: 16, label: 'Anel da clareira',
    lane: 'alta',
    landing: { id: 'fuma-shuriken-clareira', x: 281, y: 239, r: 16, label: 'Shuriken junto à clareira' },
  },
  {
    id: 'fuma-anel-margem', stage: 'margem', x: 520, y: 315, r: 16, label: 'Anel da margem leste',
    lane: 'baixa',
    landing: { id: 'fuma-shuriken-margem', x: 563, y: 285, r: 16, label: 'Shuriken na encosta' },
  },
] as const;

export type FumaStation = typeof FUMA_STATIONS[number];
export function fumaCatchLane(throwLane: FumaLane): FumaLane { return throwLane === 'alta' ? 'baixa' : 'alta'; }
