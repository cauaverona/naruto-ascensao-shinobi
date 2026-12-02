import type { Spot } from '../render/maps/types';

export const HYUGA_LOOKOUTS = [
  {
    id: 'hyuga-posto-norte', x: 352, y: 111, r: 18, label: 'Posto de sinalização · Ponte norte', exercise: 'fluxo',
    briefing: 'A lanterna parece firme. Com o Byakugan, siga o chakra que atravessa a madeira até o outro lado.',
    evidence: 'A lanterna recebe chakra pelo nó de cima. O nó baixo leva um segundo fio para a curva da margem leste.',
  },
  {
    id: 'hyuga-posto-sul', x: 344, y: 320, r: 18, label: 'Posto de sinalização · Ponte sul', exercise: 'rastro',
    briefing: 'A neblina cobre a borda da trilha. Use o Byakugan para distinguir o par de marcas que continua no mesmo sentido.',
    evidence: 'As marcas da patrulha passam pela curva leste. Ali, um fio de chakra cruza a trilha de baixo, escondido pela pedra.',
  },
] as const satisfies readonly (Spot & { exercise: 'fluxo' | 'rastro'; briefing: string; evidence: string })[];

export const HYUGA_WARD = { id: 'hyuga-selo-curva', x: 535, y: 304, r: 17, label: 'Selo atrás da pedra' } satisfies Spot;
export const HYUGA_PALMS = 'hyuga-duas-palmas';
export const HYUGA_KAITEN = 'hyuga-kaiten';
