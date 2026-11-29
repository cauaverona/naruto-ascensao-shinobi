import { PATROL_POSTS, SEAL_CLUES } from './genin-assignments';

export const SUPPLIES = [
  { id: 'fardo-1', x: 112, y: 220, label: 'Caixa de cordas' },
  { id: 'fardo-2', x: 463, y: 300, label: 'Kit de reparos' },
  { id: 'fardo-3', x: 535, y: 240, label: 'Caixa de alvos' },
] as const;

export const MISSION_OFFERS = {
  'suprimentos-ordem': {
    name: 'Suprimentos do campo',
    active: 'suprimentos',
    report: 'entrega',
    reportObjective: '',
    next: 'tora-ordem',
    briefing: [
      'Tem três caixas no Campo. Confirme o material com cada colega e recolha a que sobrar.',
      'Depois, tragam o material de volta para a Rua da Academia.',
    ],
    objectives: SUPPLIES,
    reward: 80,
  },
  'tora-ordem': {
    name: 'Captura de Tora',
    active: 'busca',
    report: 'retorno',
    reportObjective: 'Capturar Tora',
    next: 'selo-ordem',
    briefing: ['A cliente perdeu o gato Tora. Há rastros pelo Campo de Treino.', 'Examine as pistas e escolha quem vai ajudar na captura.'],
    objectives: [{ id: 'tora-rastro', label: 'Confirmar o rastro de Tora' }],
    reward: 110,
  },
  'selo-ordem': {
    name: 'O lacre trocado',
    active: 'selo-pistas',
    report: null,
    reportObjective: '',
    next: 'patrulha-ordem',
    briefing: ['A chuva apagou a etiqueta de uma encomenda. Ache o livro de entregas, o fragmento de cera e o canhoto na rua.', 'Volte quando descobrir o destino.'],
    objectives: SEAL_CLUES,
    reward: 120,
  },
  'patrulha-ordem': {
    name: 'A ronda das lanternas',
    active: 'patrulha-rota',
    report: 'patrulha-relato',
    reportObjective: 'Completar o exercício com Maki',
    next: 'ondas',
    briefing: ['Siga do lado leste do Campo de Treino até a marca da ronda ao sul.', 'Confira os dois postos. Maki, da guarda de Konoha, espera no fim do percurso.'],
    objectives: PATROL_POSTS,
    reward: 150,
  },
} as const;

export type MissionOffer = keyof typeof MISSION_OFFERS;
