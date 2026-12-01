import type { Spot } from '../render/maps/types';

export const WOODS_SEARCH_TITLE = 'O Shinobi Desaparecido';
export const TRACKING_SCROLL = { id: 'pergaminho-rastreio', name: 'Pergaminho de rastreio', preview: 2.2 };

export const SEARCH_CLUES = [
  { id: 'busca-iori-rastro', x: 243, y: 74, r: 20, label: 'Marcas no barro',
    text: 'A primeira trilha tem uma passada curta e outra comprida. A segunda é mais funda, de alguém que chegou correndo.',
    question: 'Qual delas combina com alguém que está poupando uma perna?',
    solution: 'A trilha de passos alternados', alternative: 'A trilha de passos fundos' },
  { id: 'busca-iori-abrigo', x: 552, y: 156, r: 20, label: 'Bolsa junto ao abrigo',
    text: 'Os mapas dobrados ainda estão secos. O cordão da bolsa ficou preso numa farpa e foi cortado às pressas.',
    question: 'Por que a bolsa ficou aqui?',
    solution: 'Alguém abandonou a bolsa e saiu depressa', alternative: 'Os mapas caíram no riacho' },
] as const;
export type SearchClue = typeof SEARCH_CLUES[number]['id'];
export const SEARCH_THREAT = { id: 'busca-iori-encontro', x: 501, y: 312, r: 24, label: 'Alguém na trilha sul' } satisfies Spot;
export const SEARCH_BYPASS = { id: 'busca-iori-passagem', x: 544, y: 308, r: 17, label: 'Faixa baixa junto às pedras' } satisfies Spot;
export const SEARCH_IORI = { id: 'busca-iori-localizado', x: 573, y: 271, r: 25, label: 'Iori · Shinobi da patrulha' } satisfies Spot;

export const IORI_ID = 'iori';
export const SABI_ID = 'sabi';
