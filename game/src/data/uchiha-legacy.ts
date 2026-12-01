import type { MapId } from './characters';
import type { Spot } from '../render/maps/types';

export const UCHIHA_CLUES = [
  {
    id: 'uchiha-guia-ronda', map: 'campo', x: 184, y: 184, r: 18, label: 'Caixa de rondas do Memorial',
    inscriptions: [
      'A guia original ainda tem a rubrica do guarda. Na segunda vigília, ele autorizou o deslocamento da sua família para o posto três.',
      'A nota sobre a perda do livro do distrito foi escrita no turno seguinte, com outra tinta.',
    ],
    journal: 'A guia original autorizou a saída na segunda vigília, um turno antes da nota sobre o livro do distrito.',
  },
  {
    id: 'uchiha-livro-plantao', map: 'bosque', x: 628, y: 156, r: 18, label: 'Livro de plantão junto ao abrigo',
    inscriptions: [
      'Na capa de madeira, três folhas marcam as rondas da floresta. Dentro, a folha do posto três confirma a chegada da sua família na segunda vigília.',
      'Ao lado da rubrica está a escala do abrigo. O posto três ficava na floresta, longe do distrito.',
    ],
    journal: 'O posto três era o abrigo da floresta. O livro registrou a chegada da família na segunda vigília.',
  },
] as const satisfies readonly (Spot & { map: MapId; inscriptions: readonly string[]; journal: string })[];

export const UCHIHA_WATCHFIRE = 'uchiha-chama-de-vigilia';
