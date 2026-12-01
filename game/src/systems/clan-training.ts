import {
  ABURAME_SWARM, AKIMICHI_EXPANSION, CHINOIKE_GAZE, FUMA_RETURN, HOZUKI_WATER, INUZUKA_DASH, KAGUYA_SPUR, KURAMA_VEIL,
  NARA_SHADOW, SARUTOBI_EMBERS, SENJU_BREATH, UZUMAKI_SEAL, YAMANAKA_PULSE,
} from '../data/clan-techniques';
import { JUTSUS } from '../data/jutsus';
import type { Stat } from '../data/stats';
import { addLog, type Campaign } from '../state/campaign';
import { learn } from './progression';
import { bond } from './relations';
import { spendAction } from './world';

interface Lesson {
  techniqueId: string;
  coach: string;
  location: 'campo' | 'torre' | 'hospital';
  locationHint: string;
  game: 'tactic' | 'rhythm' | 'recognition' | 'seals' | 'aim';
  title: string;
  opener: string;
  chakra: number;
  stamina: number;
}

const LESSONS: Partial<Record<string, Lesson>> = {
  Nara: {
    techniqueId: NARA_SHADOW, coach: 'shikamaru', location: 'campo',
    locationHint: 'Fale com Shikamaru no Campo de Treino à tarde.',
    game: 'tactic', title: 'Onde termina a sombra',
    opener: 'A sombra alcança a faixa do meio. Quando a trilha mudar, encontre a única passagem que cruza o terreno sem bater nas pedras.',
    chakra: 5, stamina: 0,
  },
  Akimichi: {
    techniqueId: AKIMICHI_EXPANSION, coach: 'choji', location: 'campo',
    locationHint: 'Fale com Chōji no Campo de Treino à tarde.',
    game: 'rhythm', title: 'Peso no instante do impacto',
    opener: 'Amplie o braço só quando o peso cair no pé da frente. Nos outros momentos, solte a força para não gastar o fôlego todo.',
    chakra: 0, stamina: 7,
  },
  Yamanaka: {
    techniqueId: YAMANAKA_PULSE, coach: 'ino', location: 'campo',
    locationHint: 'Fale com Ino no Campo de Treino à tarde.',
    game: 'recognition', title: 'Distinguir a intenção',
    opener: 'Uma intenção continua no mesmo lugar enquanto o resto muda. Encontre o sinal estável e mantenha os pés firmes. Durante o pulso sua guarda fica aberta.',
    chakra: 5, stamina: 0,
  },
  Uzumaki: {
    techniqueId: UZUMAKI_SEAL, coach: 'aki', location: 'torre',
    locationHint: 'Pergunte a Aki na Torre do Hokage sobre o registro de selamento.',
    game: 'seals', title: 'A cópia do registro espiral',
    opener: 'No arquivo, achei uma cópia marcada com a espiral da sua família. A tinta falha no centro, mas a sequência de selos ficou registrada na margem.',
    chakra: 5, stamina: 0,
  },
  Aburame: {
    techniqueId: ABURAME_SWARM, coach: 'shino', location: 'campo',
    locationHint: 'Fale com Shino no Campo de Treino à tarde.',
    game: 'tactic', title: 'Da manga ao alvo',
    opener: 'Uma porção vai ao alvo enquanto a outra fica na manga. Observe por qual abertura a colônia consegue sair e voltar junta.',
    chakra: 5, stamina: 0,
  },
  Inuzuka: {
    techniqueId: INUZUKA_DASH, coach: 'kiba', location: 'campo',
    locationHint: 'Fale com Kiba no Campo de Treino à tarde.',
    game: 'rhythm', title: 'Patrulha de dois ritmos',
    opener: 'O cachorro vai pelo lado de fora. Seu pé só cruza a linha quando ele chegar ao flanco. Primeiro combine com ele o nome que vai usar na patrulha.',
    chakra: 0, stamina: 6,
  },
  Senju: {
    techniqueId: SENJU_BREATH, coach: 'kaede', location: 'hospital',
    locationHint: 'Procure Kaede no Hospital de Konoha à tarde.',
    game: 'rhythm', title: 'Fôlego sob pressão',
    opener: 'Quando os braços pesarem, siga a respiração. Faça força só no sinal. A reserva de chakra serve para recuperar a cadência sem forçar o corpo.',
    chakra: 0, stamina: 5,
  },
  Sarutobi: {
    techniqueId: SARUTOBI_EMBERS, coach: 'asuma', location: 'campo',
    locationHint: 'Fale com Asuma no Campo de Treino à tarde.',
    game: 'seals', title: 'Brasas junto ao solo',
    opener: 'Escolha a faixa de terra molhada e mantenha o fogo baixo. A ideia é forçar o rival a gastar as pernas, sem espalhar as brasas pelo Campo.',
    chakra: 5, stamina: 0,
  },
  Kaguya: {
    techniqueId: KAGUYA_SPUR, coach: 'kaede', location: 'hospital',
    locationHint: 'Procure Kaede no Hospital à tarde para a prática supervisionada.',
    game: 'rhythm', title: 'A firmeza do antebraço',
    opener: 'Vá até a marca e recue. Pare a extensão se doer antes da faixa. Quero ver seis movimentos curtos e o braço firme ao final.',
    chakra: 0, stamina: 5,
  },
  Hōzuki: {
    techniqueId: HOZUKI_WATER, coach: 'aki', location: 'torre',
    locationHint: 'Pergunte a Aki na Torre do Hokage pelo registro de Kiri.',
    game: 'seals', title: 'A letra que a água preservou',
    opener: 'Uma lista de carga de Kiri trouxe anotações à margem. Elas ensinam a manter o próprio contorno enquanto o chakra se adapta ao impacto.',
    chakra: 6, stamina: 0,
  },
  Kurama: {
    techniqueId: KURAMA_VEIL, coach: 'kurenai', location: 'campo',
    locationHint: 'Fale com Kurenai no Campo de Treino à tarde.',
    game: 'recognition', title: 'A direção do reflexo',
    opener: 'Um reflexo tem o anel de dentro; os outros só imitam a borda. Depois de encontrá-lo, mantenha a atenção no detalhe até todos sumirem.',
    chakra: 5, stamina: 0,
  },
  Chinoike: {
    techniqueId: CHINOIKE_GAZE, coach: 'aki', location: 'torre',
    locationHint: 'Consulte o registro de expedição com Aki na Torre do Hokage.',
    game: 'recognition', title: 'A página sem assinatura',
    opener: 'O relatório descreve o selo em duas camadas. Quero que compare os traços antes de tirar uma conclusão sobre quem deixou essa página preservada.',
    chakra: 6, stamina: 0,
  },
  Fūma: {
    techniqueId: FUMA_RETURN, coach: 'tenten', location: 'campo',
    locationHint: 'Procure Tenten no Campo de Treino à tarde. Em dias de rastreio ela pode estar na floresta.',
    game: 'aim', title: 'A curva da shuriken',
    opener: 'Mire na faixa externa. O arco perto do alvo devolve a arma quando há espaço. Se a guarda fechar, deixe a shuriken cair e recalcule a distância.',
    chakra: 0, stamina: 5,
  },
};

const LESSON_PASS = 2 / 3;
const COMPANION_NAME = 'inuzuka-companheiro';
const COMPANION_BOND = 'inuzuka-vinculo';
export const COMPANION_NAMES = ['Sumi', 'Nagi', 'Kumo'] as const;

function validName(name: unknown): name is typeof COMPANION_NAMES[number] {
  return COMPANION_NAMES.some(option => option === name);
}

export function inuzukaCompanion(c: Campaign) {
  const name = c.flags[COMPANION_NAME];
  if (c.profile.clan !== 'Inuzuka' || !Object.hasOwn(c.jutsus, INUZUKA_DASH) || !validName(name)) return;
  const value = Number(c.flags[COMPANION_BOND]);
  return { name, bond: Number.isFinite(value) ? Math.min(100, Math.max(0, value)) : 20 };
}

export function practiceWithCompanion(c: Campaign, reps: number) {
  const companion = inuzukaCompanion(c);
  if (!companion || !Number.isFinite(reps) || reps < 1) return;
  c.flags[COMPANION_BOND] = Math.min(100, companion.bond + Math.min(6, Math.floor(reps) * 2));
}

export function clanLesson(c: Campaign) {
  if (!Object.hasOwn(LESSONS, c.profile.clan)) return;
  const lesson = LESSONS[c.profile.clan];
  if (!lesson || c.era !== 'classico' || c.rank === 'Estudante da Academia' || Object.hasOwn(c.jutsus, lesson.techniqueId)) return;
  const technique = JUTSUS[lesson.techniqueId];
  const missing = Object.entries(technique.requirements)
    .filter(([stat, minimum]) => c.stats[stat as Stat] < minimum)
    .map(([stat, minimum]) => `${stat} ${c.stats[stat as Stat]}/${minimum}`);
  return { ...lesson, technique, missing };
}

export function localClanLesson(c: Campaign, coach: string) {
  const lesson = clanLesson(c);
  const atLesson = lesson && (lesson.location === c.map || (lesson.coach === 'tenten' && c.map === 'bosque'));
  if (atLesson && lesson.coach === coach && c.period === 1 && c.actions > 0) return lesson;
}

export function completeClanLesson(c: Campaign, coach: string, score: number, companionName?: string) {
  const lesson = localClanLesson(c, coach);
  if (!lesson || lesson.missing.length || c.chakra < lesson.chakra || c.stamina < lesson.stamina
    || !Number.isFinite(score) || score < 0 || score > 1) return;
  if (lesson.technique.needsCompanion && !validName(companionName)) return;
  c.chakra -= lesson.chakra;
  c.stamina -= lesson.stamina;
  const passed = score >= LESSON_PASS;
  if (passed) {
    learn(c, lesson.techniqueId, 35);
    if (lesson.technique.needsCompanion && validName(companionName)) {
      c.flags[COMPANION_NAME] = companionName;
      c.flags[COMPANION_BOND] = 20;
    }
    if (c.npcs[coach]) bond(c, coach, { respeito: 3, confianca: 2 }, `Praticou ${lesson.technique.name} comigo.`);
    addLog(c, `Aprendeu ${lesson.technique.name} durante ${lesson.title}.`);
  }
  return { passed, nightfall: spendAction(c) };
}
