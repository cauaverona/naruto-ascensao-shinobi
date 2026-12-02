import type { Jutsu } from './jutsus';

export const NARA_SHADOW = 'nara-sombra-de-imitacao';
export const AKIMICHI_EXPANSION = 'akimichi-impacto-de-expansao';
export const AKIMICHI_ROLL = 'akimichi-tanque-humano';
export const YAMANAKA_PULSE = 'yamanaka-pulso-mental';
export const UZUMAKI_SEAL = 'uzumaki-selo-de-dissipacao';
export const ABURAME_SWARM = 'aburame-drenagem';
export const INUZUKA_DASH = 'inuzuka-investida';
export const INSECT_LIMIT = 2;
export const SENJU_BREATH = 'senju-segundo-folego';
export function senjuBreathRecovery(mastery: number) { return 7 + Math.floor(mastery / 20); }
export const SARUTOBI_EMBERS = 'sarutobi-brasa-de-cobertura';
export const KAGUYA_SPUR = 'kaguya-espora';
export const HOZUKI_WATER = 'hozuki-fluidez';
export const KURAMA_VEIL = 'kurama-veu-dos-sentidos';
export const CHINOIKE_GAZE = 'chinoike-olhar-escarlate';
export const FUMA_RETURN = 'fuma-shuriken-de-retorno';

export const CLAN_TECHNIQUES: Record<string, Jutsu> = {
  [NARA_SHADOW]: {
    id: NARA_SHADOW, name: 'Kagemane: Sombra de Imitação', meaning: 'Prende os pés à sombra do usuário',
    category: 'Ninjutsu', rank: 'D', clan: 'Nara', era: 'classico', acquisition: 'Exercício tático com Shikamaru',
    requirements: { Inteligência: 5, 'Controle de chakra': 4 }, chakraCost: 7, staminaCost: 0, range: [1, 1],
    effect: 'damage', power: 2, visual: 'shadow', onHit: 'root', attackStat: 'Inteligência',
    trains: ['Inteligência', 'Controle de chakra'],
    description: 'Um acerto fora da guarda impede deslocamentos até o fim da rodada seguinte. A sombra só alcança a zona média.',
  },
  [AKIMICHI_EXPANSION]: {
    id: AKIMICHI_EXPANSION, name: 'Baika: Impacto de Expansão', meaning: 'Amplia o braço durante o golpe',
    category: 'Taijutsu', rank: 'D', clan: 'Akimichi', era: 'classico', acquisition: 'Série de impacto com Chōji',
    requirements: { Força: 5, Resistência: 4 }, chakraCost: 4, staminaCost: 8, range: [0, 0],
    effect: 'damage', power: 13, visual: 'expansion', onHit: 'push', attackStat: 'Força',
    trains: ['Força', 'Resistência'],
    description: 'Com um acerto limpo, o golpe empurra o rival para a distância média. O braço ampliado exige chakra e fôlego.',
    evolvesTo: [AKIMICHI_ROLL],
  },
  [AKIMICHI_ROLL]: {
    id: AKIMICHI_ROLL, name: 'Tanque Humano', meaning: 'Rolamento de corpo expandido',
    category: 'Taijutsu', rank: 'C', clan: 'Akimichi', era: 'classico', acquisition: 'Circuito de expansão com Chōji no Campo de Treino',
    requirements: { Força: 7, Resistência: 6, 'Controle de chakra': 5 }, chakraCost: 6, staminaCost: 10, range: [1, 1],
    effect: 'damage', power: 14, visual: 'expansion-roll', onHit: 'close', attackStat: 'Força',
    reservePower: { remaining: 8, bonus: 5 },
    trains: ['Resistência', 'Força'],
    description: 'Parte da distância média e se aproxima com um acerto limpo. Se sobrarem pelo menos 8 RES depois do custo, o impulso adiciona 5 de potência.',
  },
  [YAMANAKA_PULSE]: {
    id: YAMANAKA_PULSE, name: 'Pulso Mental', meaning: 'Interferência mental de curta duração',
    category: 'Ninjutsu', rank: 'D', clan: 'Yamanaka', era: 'classico', acquisition: 'Leitura de intenção com Ino',
    requirements: { Percepção: 4, Genjutsu: 4 }, chakraCost: 8, staminaCost: 0, range: [0, 1],
    effect: 'damage', power: 3, visual: 'illusion', onHit: 'silence', attackStat: 'Genjutsu', exposesUser: true,
    trains: ['Genjutsu', 'Percepção'],
    description: 'Um acerto fora da guarda interrompe a concentração e as técnicas de chakra até o fim da rodada seguinte. Ao usar, você fica vulnerável até o fim da rodada seguinte.',
  },
  [UZUMAKI_SEAL]: {
    id: UZUMAKI_SEAL, name: 'Selo de Dissipação', meaning: 'Fūinjutsu para desfazer truques de chakra',
    category: 'Fūinjutsu', rank: 'D', clan: 'Uzumaki', era: 'classico', acquisition: 'Registro de selamento no arquivo de Aki',
    requirements: { 'Controle de chakra': 5, Resistência: 4 }, chakraCost: 6, staminaCost: 0, range: [0, 2],
    effect: 'dispel', visual: 'seal', trains: ['Fūinjutsu', 'Controle de chakra'],
    description: 'Gasta um turno para dissipar os clones e o disfarce do adversário. Disponível enquanto houver um truque visível para desfazer.',
  },
  [ABURAME_SWARM]: {
    id: ABURAME_SWARM, name: 'Colônia de Drenagem', meaning: 'Insetos da colônia drenam chakra do alvo',
    category: 'Ninjutsu', rank: 'D', clan: 'Aburame', era: 'classico', acquisition: 'Treino de dispersão com Shino',
    requirements: { 'Controle de chakra': 4, Percepção: 5 }, chakraCost: 4, staminaCost: 0, range: [1, 2],
    effect: 'damage', power: 6, visual: 'swarm', onHit: 'siphon', insectCost: 1, attackStat: 'Percepção',
    trains: ['Percepção', 'Controle de chakra'],
    description: 'Gasta uma porção do enxame. Um acerto fora da guarda tira até 5 CH do rival e devolve até 3 CH a você. Concentre-se para reagrupar uma porção.',
  },
  [INUZUKA_DASH]: {
    id: INUZUKA_DASH, name: 'Investida em Dupla', meaning: 'O companheiro pressiona o flanco durante a aproximação',
    category: 'Taijutsu', rank: 'D', clan: 'Inuzuka', era: 'classico', acquisition: 'Primeira patrulha acompanhada por Kiba',
    requirements: { Velocidade: 5, Percepção: 4 }, chakraCost: 3, staminaCost: 6, range: [1, 1],
    effect: 'damage', power: 8, visual: 'hound', onHit: 'close', needsCompanion: true, attackStat: 'Velocidade',
    trains: ['Velocidade', 'Taijutsu'],
    description: 'A dupla ataca da zona média e termina corpo a corpo quando acerta fora da guarda. O vínculo com o companheiro aumenta o dano.',
  },
  [SENJU_BREATH]: {
    id: SENJU_BREATH, name: 'Segundo Fôlego', meaning: 'Canaliza a reserva vital para recuperar energia física',
    category: 'Ninjutsu', rank: 'D', clan: 'Senju', era: 'classico', acquisition: 'Treino respiratório com Kaede',
    requirements: { Vitalidade: 5, Resistência: 5 }, chakraCost: 8, staminaCost: 0, range: [0, 2],
    effect: 'stamina-recovery', visual: 'recovery', trains: ['Resistência', 'Vitalidade'],
    description: 'Recupera de 7 a 12 RES conforme o domínio. Usa um turno e funciona uma vez por duelo.',
  },
  [SARUTOBI_EMBERS]: {
    id: SARUTOBI_EMBERS, name: 'Katon: Brasa de Cobertura', meaning: 'Faixa de brasas que desgasta o rival',
    category: 'Ninjutsu', rank: 'D', clan: 'Sarutobi', era: 'classico', element: 'Fogo', acquisition: 'Exercício de Katon com Asuma',
    requirements: { Ninjutsu: 5, 'Controle de chakra': 4 }, chakraCost: 9, staminaCost: 0, range: [1, 2],
    effect: 'damage', power: 9, visual: 'fire', onHit: 'scorch', trains: ['Ninjutsu', 'Controle de chakra'],
    description: 'Além do dano, um acerto fora da guarda tira até 6 RES do rival.',
  },
  [KAGUYA_SPUR]: {
    id: KAGUYA_SPUR, name: 'Espora Óssea', meaning: 'Usa uma projeção óssea curta para golpear de perto',
    category: 'Taijutsu', rank: 'C', clan: 'Kaguya', era: 'classico', acquisition: 'Exercício supervisionado com Kaede',
    requirements: { Força: 5, Taijutsu: 5 }, chakraCost: 0, staminaCost: 5, healthCost: 4, range: [0, 0],
    effect: 'guard-break', power: 13, visual: 'bone', attackStat: 'Força', trains: ['Força', 'Taijutsu'],
    description: 'Conserva 80% do dano contra a guarda. Cada golpe exige fôlego e custa 4 PV ao usuário. Só pode ser usado se houver PV para sobreviver ao custo.',
  },
  [HOZUKI_WATER]: {
    id: HOZUKI_WATER, name: 'Hidratação Parcial', meaning: 'O corpo perde consistência para amortecer contato físico',
    category: 'Ninjutsu', rank: 'C', clan: 'Hōzuki', era: 'classico', acquisition: 'Registro de Kiri no arquivo de Aki',
    requirements: { 'Controle de chakra': 5, Chakra: 5 }, chakraCost: 8, staminaCost: 0, range: [0, 2],
    effect: 'liquefy', visual: 'hydration', trains: ['Controle de chakra', 'Resistência'],
    description: 'Até o fim da rodada seguinte, reduz em 65% o primeiro golpe de taijutsu, kunai ou shuriken recebido.',
  },
  [KURAMA_VEIL]: {
    id: KURAMA_VEIL, name: 'Véu dos Sentidos', meaning: 'Faz o adversário julgar mal a direção do próximo golpe',
    category: 'Genjutsu', rank: 'D', clan: 'Kurama', era: 'classico', acquisition: 'Exercício de percepção com Kurenai',
    requirements: { Genjutsu: 5, Percepção: 4 }, chakraCost: 7, staminaCost: 0, range: [0, 2],
    effect: 'damage', power: 3, visual: 'illusion', onHit: 'blur', attackStat: 'Genjutsu', trains: ['Genjutsu', 'Percepção'],
    description: 'Um acerto fora da guarda reduz em 22 pontos percentuais a chance de acerto do próximo ataque do rival. Expira ao fim da rodada seguinte.',
  },
  [CHINOIKE_GAZE]: {
    id: CHINOIKE_GAZE, name: 'Olhar Escarlate', meaning: 'Interfere na percepção de um rival debilitado',
    category: 'Genjutsu', rank: 'C', clan: 'Chinoike', era: 'classico', acquisition: 'Leitura de um registro de expedição com Aki',
    requirements: { Percepção: 5, Genjutsu: 5 }, chakraCost: 9, staminaCost: 0, targetHpRatio: 0.55, range: [0, 1],
    effect: 'damage', power: 11, visual: 'illusion', onHit: 'slow', attackStat: 'Genjutsu', trains: ['Genjutsu', 'Percepção'],
    description: 'Disponível quando o rival está com até 55% dos PV. Um acerto fora da guarda reduz a iniciativa dele na rodada seguinte.',
  },
  [FUMA_RETURN]: {
    id: FUMA_RETURN, name: 'Shuriken de Retorno', meaning: 'Arremesso curvo de longa distância',
    category: 'Bukijutsu', rank: 'D', clan: 'Fūma', era: 'classico', acquisition: 'Série de arremessos com Tenten',
    requirements: { Bukijutsu: 5, Percepção: 4 }, chakraCost: 0, staminaCost: 5, shurikenCost: 1, range: [2, 2],
    effect: 'damage', power: 9, visual: 'returning-shuriken', onHit: 'return-shuriken', attackStat: 'Bukijutsu', trains: ['Bukijutsu', 'Percepção'],
    description: 'Só funciona a longa distância. Gasta uma shuriken e devolve a arma ao acertar um alvo fora da guarda.',
  },
};
