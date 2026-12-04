// Catálogo de técnicas (seção 10). Estrutura preparada para todas as eras.
// O catálogo inclui as técnicas da Academia e técnicas de combate usadas na Vida Genin.
import type { Element, Stat } from './stats';
import { CLAN_TECHNIQUES } from './clan-techniques';
import { HYUGA_KAITEN, HYUGA_PALMS } from './hyuga-patrol';
import { UCHIHA_WATCHFIRE } from './uchiha-legacy';

export type JutsuCategory = 'Ninjutsu' | 'Taijutsu' | 'Genjutsu' | 'Bukijutsu' | 'Fūinjutsu';
export type JutsuRank = 'E' | 'D' | 'C' | 'B' | 'A' | 'S';
export type CombatEffect = 'clones' | 'substitution' | 'disguise' | 'damage' | 'recovery' | 'ice-guard' | 'guard-break' | 'dispel' | 'stamina-recovery' | 'liquefy' | 'sharingan' | 'kaiten';

export interface Jutsu {
  id: string;
  name: string;
  /** Tradução exibida junto ao nome. */
  meaning: string;
  category: JutsuCategory;
  rank: JutsuRank;
  element?: Element;
  clan?: string;
  era: 'academia' | 'classico' | 'timeskip' | 'shippuden' | 'lendas' | 'guerra' | 'legado';
  /** Como se aprende (professor, pergaminho, evento). */
  acquisition: string;
  requirements: Partial<Record<Stat, number>>;
  chakraCost: number;
  staminaCost: number;
  /** Alcance em zonas de distância do combate (0 corpo a corpo, 1 médio, 2 longe). */
  range: [number, number];
  effect: CombatEffect;
  power?: number;
  visual?: 'ice' | 'ice-guard' | 'slash' | 'chakra' | 'sand' | 'water-shark' | 'serpent' | 'rasengan' | 'scalpel' | 'illusion' | 'stone' | 'web' | 'twin' | 'recovery'
    | 'shadow' | 'expansion' | 'expansion-roll' | 'seal' | 'swarm' | 'hound' | 'fire' | 'bone' | 'hydration' | 'returning-shuriken' | 'sharingan' | 'watchfire' | 'tenketsu' | 'kaiten';
  onHit?: 'chill' | 'drain' | 'slow' | 'root' | 'push' | 'silence' | 'siphon' | 'close' | 'scorch' | 'blur' | 'return-shuriken' | 'tenketsu';
  exposesUser?: boolean;
  insectCost?: number;
  healthCost?: number;
  shurikenCost?: number;
  targetHpRatio?: number;
  scattersClone?: true;
  needsCompanion?: boolean;
  attackStat?: Stat;
  reservePower?: { remaining: number; bonus: number };
  /** Atributo que treina com o uso. */
  trains: Stat[];
  evolvesTo?: string[];
  description: string;
}

export const MEDICAL_PALM = 'palma-de-cura';
export const HYOTON = 'hyoton';
export const HYOTON_GUARD = 'hyoton-guarda-cristalina';
export const GUARD_BREAK = 'passo-de-contraguarda';
export const SAND_SURGE = 'onda-de-areia';
export const WATER_SHARK = 'suiton-suikodan';
export const SHARINGAN_READING = 'sharingan-leitura';
export const SHARINGAN_FOCUS = 'sharingan-foco';
export const COPYING_ALLOWED: ReadonlySet<string> = new Set(['henge', 'bunshin', 'kage-bunshin', 'gokakyu']);

function encounterTechnique(
  id: string, name: string, description: string, range: [number, number], power: number,
  visual: NonNullable<Jutsu['visual']>, onHit?: Jutsu['onHit'],
): Jutsu {
  return {
    id, name, meaning: description, description, category: visual === 'illusion' ? 'Genjutsu' : 'Ninjutsu', rank: 'D', era: 'classico',
    acquisition: 'Técnica de personagem da campanha', requirements: {},
    chakraCost: 8, staminaCost: 0, range, effect: 'damage', power, visual, onHit,
    attackStat: visual === 'illusion' ? 'Genjutsu' : visual === 'scalpel' ? 'Ninjutsu médico' : undefined,
    trains: ['Ninjutsu', 'Controle de chakra'],
  };
}

export const ENCOUNTER_JUTSUS = {
  orochimaru: encounterTechnique('serpentes-da-manga', 'Serpentes da manga', 'Um bote de serpentes avança a partir da manga.', [0, 2], 10, 'serpent'),
  jiraiya: encounterTechnique('rasengan', 'Rasengan', 'Chakra concentrado gira na palma da mão.', [0, 1], 11, 'rasengan'),
  kabuto: encounterTechnique('bisturi-de-chakra', 'Bisturi de chakra', 'Um corte preciso compromete a circulação de chakra.', [0, 1], 8, 'scalpel', 'drain'),
  itachi: encounterTechnique('ilusao-do-sharingan', 'Ilusão do Sharingan', 'A percepção falha por um instante sob o genjutsu.', [0, 2], 8, 'illusion', 'slow'),
  jirobo: encounterTechnique('investida-de-pedra', 'Investida de pedra', 'Uma sequência de blocos ergue-se do chão.', [0, 1], 8, 'stone'),
  kidomaru: encounterTechnique('teia-do-som', 'Teia de aranha', 'Uma trama de chakra atrapalha o próximo movimento.', [1, 2], 7, 'web', 'slow'),
  tayuya: encounterTechnique('genjutsu-da-flauta', 'Genjutsu da flauta', 'O eco da flauta confunde o alvo e atrasa sua reação.', [0, 2], 8, 'illusion', 'slow'),
  sakon: encounterTechnique('investida-dos-gemeos', 'Investida dos gêmeos', 'Ukon sai do ponto cego enquanto Sakon ocupa a frente.', [0, 1], 9, 'twin'),
} as const;

export const JUTSUS: Record<string, Jutsu> = {
  ...Object.fromEntries(Object.values(ENCOUNTER_JUTSUS).map(technique => [technique.id, technique])),
  ...CLAN_TECHNIQUES,
  henge: {
    id: 'henge', name: 'Henge no Jutsu', meaning: 'Técnica da Transformação', category: 'Ninjutsu', rank: 'E', era: 'academia',
    acquisition: 'Aula de Iruka na Academia', requirements: {}, chakraCost: 3, staminaCost: 0, range: [0, 2], effect: 'disguise',
    trains: ['Ninjutsu', 'Controle de chakra'],
    description: 'Muda a aparência do usuário. Em combate, o disfarce confunde o adversário e prepara um ataque surpresa.',
  },
  kawarimi: {
    id: 'kawarimi', name: 'Kawarimi no Jutsu', meaning: 'Técnica da Substituição', category: 'Ninjutsu', rank: 'E', era: 'academia',
    acquisition: 'Aula de Iruka na Academia', requirements: {}, chakraCost: 5, staminaCost: 0, range: [0, 2], effect: 'substitution',
    trains: ['Ninjutsu', 'Velocidade'],
    description: 'Troca de lugar com um objeto próximo no instante do golpe. Anula o próximo ataque recebido e deixa você atrás do adversário.',
  },
  bunshin: {
    id: 'bunshin', name: 'Bunshin no Jutsu', meaning: 'Técnica do Clone', category: 'Ninjutsu', rank: 'E', era: 'academia',
    acquisition: 'Aula de Iruka na Academia', requirements: {}, chakraCost: 4, staminaCost: 0, range: [0, 2], effect: 'clones',
    trains: ['Ninjutsu', 'Controle de chakra'],
    description: 'Cria cópias ilusórias sem corpo. Os clones não causam dano, mas podem atrair os golpes do adversário. Exige controle fino de chakra.',
  },
  // ——— Vida Genin ———
  [MEDICAL_PALM]: {
    id: MEDICAL_PALM, name: 'Palma de Cura', meaning: 'Ninjutsu médico de recuperação pessoal',
    category: 'Ninjutsu', rank: 'D', era: 'classico', acquisition: 'Formação supervisionada de Kaede no Hospital de Konoha',
    requirements: { 'Controle de chakra': 5, Ninjutsu: 4 }, chakraCost: 9, staminaCost: 0, range: [0, 2],
    effect: 'recovery', visual: 'recovery', trains: ['Ninjutsu médico', 'Controle de chakra'],
    description: 'Recupera PV do usuário uma vez por duelo, em qualquer distância. O domínio e o Ninjutsu médico aumentam a recuperação. Usa um turno.',
  },
  'kage-bunshin': {
    id: 'kage-bunshin', name: 'Kage Bunshin no Jutsu', meaning: 'Técnica do Clone das Sombras', category: 'Ninjutsu', rank: 'B', era: 'classico',
    acquisition: 'Pergaminho proibido de Konoha', requirements: { Chakra: 12 }, chakraCost: 18, staminaCost: 0, range: [0, 2], effect: 'clones',
    trains: ['Ninjutsu', 'Chakra'], evolvesTo: ['tajuu-kage-bunshin'],
    description: 'Forma mais cópias que o Bunshin comum e exige muito mais chakra.',
  },
  [HYOTON]: {
    id: HYOTON, name: 'Hyōton: Estilhaços de Gelo', meaning: 'Liberação de Gelo', category: 'Ninjutsu', rank: 'C', clan: 'Yuki', era: 'classico',
    acquisition: 'Caderno da família Yuki, na Pedra de meditação após a Vida Genin', requirements: { 'Controle de chakra': 5, Ninjutsu: 4 },
    chakraCost: 11, staminaCost: 0, range: [1, 2], effect: 'damage', power: 12, visual: 'ice', onHit: 'chill',
    trains: ['Ninjutsu', 'Controle de chakra'], evolvesTo: [HYOTON_GUARD],
    description: 'Lança gelo a média ou longa distância. Um acerto fora da guarda reduz a iniciativa do alvo em 2 na próxima rodada.',
  },
  [HYOTON_GUARD]: {
    id: HYOTON_GUARD, name: 'Hyōton: Guarda Cristalina', meaning: 'Barreira de gelo moldada à frente do usuário',
    category: 'Ninjutsu', rank: 'C', clan: 'Yuki', era: 'classico', acquisition: 'Segunda prova do caderno da família Yuki',
    requirements: { 'Controle de chakra': 6 }, chakraCost: 8, staminaCost: 0, range: [0, 2],
    effect: 'ice-guard', visual: 'ice-guard', trains: ['Controle de chakra', 'Ninjutsu'],
    description: 'Absorve parte do primeiro golpe recebido. Dura até o fim da rodada seguinte. A absorção vai de 10 a 15 PV conforme o domínio.',
  },
  [GUARD_BREAK]: {
    id: GUARD_BREAK, name: 'Passo de Contraguarda', meaning: 'Golpe lateral à curta distância',
    category: 'Taijutsu', rank: 'D', clan: 'Sem clã', era: 'classico', acquisition: 'Mentoria de Might Guy para um shinobi sem clã',
    requirements: { Taijutsu: 5, Resistência: 4 }, chakraCost: 0, staminaCost: 7, range: [0, 0],
    effect: 'guard-break', power: 9, visual: 'slash', attackStat: 'Taijutsu', trains: ['Taijutsu', 'Resistência'],
    description: 'Um golpe físico que mantém 80% do dano contra a guarda comum. Exige fôlego e distância corpo a corpo. O domínio aumenta o dano.',
  },
  [SAND_SURGE]: {
    id: SAND_SURGE, name: 'Investida de areia', meaning: 'Onda de areia da cabaça', category: 'Ninjutsu', rank: 'D', era: 'classico',
    acquisition: 'Técnica exclusiva de Gaara neste duelo', requirements: {},
    chakraCost: 7, staminaCost: 0, range: [0, 2], effect: 'damage', power: 10, visual: 'sand',
    trains: ['Ninjutsu', 'Controle de chakra'],
    description: 'A areia sobe do chão e avança em uma onda. A guarda reduz o impacto e a substituição evita o golpe.',
  },
  [WATER_SHARK]: {
    id: WATER_SHARK, name: 'Suiton: Suikōdan', meaning: 'Projétil de tubarão de água', category: 'Ninjutsu', rank: 'C', element: 'Água', era: 'classico',
    acquisition: 'Técnica exclusiva de Kisame neste duelo', requirements: {},
    chakraCost: 11, staminaCost: 0, range: [1, 2], effect: 'damage', power: 9, visual: 'water-shark',
    trains: ['Ninjutsu', 'Chakra'],
    description: 'Molda a água em um tubarão de chakra que avança a média ou longa distância.',
  },
  gokakyu: {
    id: 'gokakyu', name: 'Katon: Gōkakyū no Jutsu', meaning: 'Grande Bola de Fogo', category: 'Ninjutsu', rank: 'C', element: 'Fogo', era: 'classico',
    acquisition: 'Tradição do clã Uchiha ou mestre de Katon', requirements: { Ninjutsu: 6, Chakra: 6 }, chakraCost: 12, staminaCost: 0, range: [1, 2], effect: 'damage', power: 18,
    trains: ['Ninjutsu', 'Chakra'],
    description: 'Uma grande esfera de fogo expelida pela boca.',
  },
  'juken-inicial': {
    id: 'juken-inicial', name: 'Byakugan: Palma do Jūken', meaning: 'Golpe nos pontos de chakra', category: 'Taijutsu',
    rank: 'C', clan: 'Hyūga', era: 'classico', acquisition: 'Prova da linhagem na Pedra de meditação',
    requirements: { Percepção: 6, Taijutsu: 5 }, range: [0, 0], chakraCost: 8, staminaCost: 0,
    effect: 'damage', power: 12, visual: 'chakra', onHit: 'drain', attackStat: 'Taijutsu', trains: ['Taijutsu', 'Percepção'], evolvesTo: [HYUGA_PALMS],
    description: 'Uma palma a curta distância. Se acertar fora da guarda, drena até 5 CH do alvo.',
  },
  [HYUGA_PALMS]: {
    id: HYUGA_PALMS, name: 'Oito Trigramas: Duas Palmas', meaning: 'Golpes sucessivos nos pontos de fluxo de chakra',
    category: 'Taijutsu', rank: 'C', clan: 'Hyūga', era: 'classico', acquisition: 'Treino de precisão com Neji após a ronda da floresta',
    requirements: { Percepção: 6, Taijutsu: 5, 'Controle de chakra': 5 }, chakraCost: 9, staminaCost: 3, range: [0, 0],
    effect: 'damage', power: 9, visual: 'tenketsu', onHit: 'tenketsu', attackStat: 'Taijutsu', trains: ['Taijutsu', 'Controle de chakra'],
    description: 'Um acerto fora da guarda drena até 4 CH e impede o rival de Concentrar até o fim da rodada seguinte.',
    evolvesTo: [HYUGA_KAITEN],
  },
  [HYUGA_KAITEN]: {
    id: HYUGA_KAITEN, name: 'Oito Trigramas: Kaiten', meaning: 'Rotação defensiva de chakra',
    category: 'Taijutsu', rank: 'B', clan: 'Hyūga', era: 'classico', acquisition: 'Prática defensiva com Neji no Dojô Hyūga',
    requirements: { Taijutsu: 7, Percepção: 6, 'Controle de chakra': 7, Resistência: 5 },
    chakraCost: 10, staminaCost: 5, range: [0, 2], effect: 'kaiten', visual: 'kaiten',
    trains: ['Taijutsu', 'Controle de chakra'],
    description: 'Gira antes dos ataques e absorve parte do primeiro golpe direto nesta rodada. Protege mais contra golpes físicos e arremessos. Se anular um golpe corpo a corpo, afasta o rival. Genjutsu atravessa a rotação.',
  },
  [SHARINGAN_READING]: {
    id: SHARINGAN_READING, name: 'Sharingan: Leitura de abertura', meaning: 'Ataque guiado pelo primeiro tomoe', category: 'Taijutsu',
    rank: 'C', clan: 'Uchiha', era: 'classico', acquisition: 'Prova da linhagem na Pedra de meditação',
    requirements: { Percepção: 6, 'Controle de chakra': 5 }, range: [0, 1], chakraCost: 9, staminaCost: 0,
    effect: 'damage', power: 13, visual: 'slash', attackStat: 'Percepção', trains: ['Percepção', 'Controle de chakra'],
    description: 'Lê a postura adversária para atacar a abertura. A percepção aumenta o dano.',
  },
  [SHARINGAN_FOCUS]: {
    id: SHARINGAN_FOCUS, name: 'Sharingan: Leitura de Padrões', meaning: 'Mantém o olhar ativo por um período curto',
    category: 'Ninjutsu', rank: 'C', clan: 'Uchiha', era: 'classico', acquisition: 'Revisão de um duelo na Pedra de meditação',
    requirements: { Percepção: 6, 'Controle de chakra': 5 }, chakraCost: 7, staminaCost: 0, range: [0, 2],
    effect: 'sharingan', visual: 'sharingan', trains: ['Percepção', 'Controle de chakra'],
    description: 'Indica a intenção geral do rival nas próximas duas rodadas e ajuda a distinguir clones. No terceiro tomoe, resiste a interferências de genjutsu e pode registrar técnicas observadas.',
  },
  [UCHIHA_WATCHFIRE]: {
    id: UCHIHA_WATCHFIRE, name: 'Katon: Chama de Vigília', meaning: 'Três chamas baixas varrem a passagem',
    category: 'Ninjutsu', rank: 'C', clan: 'Uchiha', element: 'Fogo', era: 'classico',
    acquisition: 'Prática com o registro da família no Pátio do Leque ou no Campo de Treino',
    requirements: { 'Controle de chakra': 6, Ninjutsu: 5 }, chakraCost: 9, staminaCost: 0, range: [1, 1],
    effect: 'damage', power: 8, visual: 'watchfire', scattersClone: true, trains: ['Controle de chakra', 'Ninjutsu'],
    description: 'Dissipa um clone ao executar a técnica e depois tenta atingir o rival a média distância. Outras cópias ainda podem interceptar o golpe.',
  },
};

export const ACADEMY_JUTSUS = Object.values(JUTSUS).filter((j) => j.era === 'academia');

export function techniqueCost(j: Jutsu, inBattle = true): string {
  return [
    j.chakraCost ? `${j.chakraCost} CH` : '',
    j.staminaCost ? `${j.staminaCost} RES` : '',
    inBattle && j.insectCost ? `${j.insectCost} porção do enxame` : '',
    inBattle && j.healthCost ? `${j.healthCost} PV` : '',
    inBattle && j.shurikenCost ? `${j.shurikenCost} shuriken` : '',
  ].filter(Boolean).join(' + ');
}

/** Chance de executar a técnica com sucesso. Domínio e controle importam mais que reserva. */
export function castChance(mastery: number, control: number, rank: JutsuRank = 'E'): number {
  const difficulty = { E: 0, D: 8, C: 18, B: 30, A: 45, S: 60 }[rank];
  return Math.max(0.05, Math.min(0.98, 0.35 + mastery / 160 + control * 0.03 - difficulty / 100));
}
