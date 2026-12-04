import type { Stat } from '../data/stats';
import { GUARD_BREAK, JUTSUS } from '../data/jutsus';
import { addLog, type Campaign } from '../state/campaign';
import { npcAgenda } from './npc-agenda';
import { applyTraining, clampVitals, learn } from './progression';
import { bond } from './relations';
import { spendAction } from './world';

const DRILLS = {
  'rock-lee': {
    title: 'Cadência com Rock Lee',
    opener: 'Imite meu ritmo entre as estacas. Quero ver a mesma postura no primeiro e no último passo.',
    stats: ['Taijutsu', 'Velocidade'], cost: 4,
  },
  guy: {
    title: 'Condicionamento com Guy',
    opener: 'Lee me contou que você encontrou seu ritmo. Agora mantenha a guarda durante a série inteira, mesmo com os braços cansados.',
    stats: ['Resistência', 'Força'], cost: 6,
  },
} satisfies Record<string, { title: string; opener: string; stats: Stat[]; cost: number }>;

type Coach = keyof typeof DRILLS;
const PASS_SCORE = 0.5;
export const COUNTERSTEP_SCORE = 0.67;
const COUNTERSTEP = JUTSUS[GUARD_BREAK];

function leeReady(c: Campaign) {
  const { amizade, respeito } = c.npcs['rock-lee'].bond;
  return Math.max(amizade, respeito) >= 10;
}

function counterstepRequirements(c: Campaign) {
  return Object.entries(COUNTERSTEP.requirements)
    .filter(([stat, minimum]) => c.stats[stat as Stat] < minimum)
    .map(([stat, minimum]) => `${stat} ${c.stats[stat as Stat]}/${minimum}`);
}

function coachAvailable(c: Campaign, coach: Coach) {
  return c.map === 'campo' && c.quest === 'aula' && c.period === 1 && c.actions > 0
    && npcAgenda(c).some(({ id, map }) => id === coach && map === 'campo');
}

export function fieldDrill(c: Campaign, coach: string): ({ coach: Coach } & (typeof DRILLS)[Coach]) | undefined {
  if (coach !== 'rock-lee' && coach !== 'guy') return;
  if (!coachAvailable(c, coach)) return;
  if (coach === 'rock-lee') {
    if (c.flags['cadencia-lee'] || !leeReady(c)) return;
  } else if (!c.flags['cadencia-lee'] || c.flags['condicionamento-guy-dia'] === c.day) return;
  return { coach, ...DRILLS[coach] };
}

export function fieldMentoringProgress(c: Campaign): string | undefined {
  if (!c.flags['cadencia-lee']) return;
  if (!c.flags['condicionamento-guy-dia']) return 'Converse com Guy no Campo de Treino à tarde';
  if (eligibleCounterstep(c)) return 'Converse com Guy no Campo de Treino à tarde sobre um treino de especialização';
  return c.flags['condicionamento-guy-dia'] === c.day ? 'Série de Guy concluída hoje' : 'Nova série de Guy no Campo à tarde';
}

function eligibleCounterstep(c: Campaign) {
  return c.profile.clan === 'Sem clã' && c.era === 'classico' && c.rank !== 'Estudante da Academia'
    && !!c.flags['condicionamento-guy-dia'] && !Object.hasOwn(c.jutsus, GUARD_BREAK);
}

export function taijutsuMentorship(c: Campaign) {
  if (c.profile.clan !== 'Sem clã' || c.era !== 'classico' || c.rank === 'Estudante da Academia') return;
  if (!c.flags['cadencia-lee']) {
    return { coach: 'rock-lee', title: DRILLS['rock-lee'].title, missing: leeReady(c) ? [] : ['amizade ou respeito de Rock Lee (10)'] } as const;
  }
  if (!c.flags['condicionamento-guy-dia']) return { coach: 'guy', title: DRILLS.guy.title, missing: [] } as const;
  if (eligibleCounterstep(c)) return { coach: 'guy', title: COUNTERSTEP.name, missing: counterstepRequirements(c) } as const;
}

export function counterstepDrill(c: Campaign) {
  if (!eligibleCounterstep(c) || !coachAvailable(c, 'guy')) return;
  return { technique: COUNTERSTEP, missing: counterstepRequirements(c) };
}

export function completeCounterstepDrill(c: Campaign, score: number) {
  const drill = counterstepDrill(c);
  if (!drill || drill.missing.length || c.stamina < COUNTERSTEP.staminaCost
    || !Number.isFinite(score) || score < 0 || score > 1) return;
  c.stamina -= COUNTERSTEP.staminaCost;
  const passed = score >= COUNTERSTEP_SCORE;
  if (passed) {
    learn(c, GUARD_BREAK, 40);
    bond(c, 'guy', { respeito: 3, confianca: 2 }, 'Dominou a troca de base sem abrir mão da guarda.');
  }
  addLog(c, `Especialização de Guy · ${Math.round(score * 100)} pontos. ${passed ? 'Aprendeu o Passo de Contraguarda.' : 'O passo precisa de mais precisão.'}`);
  const nightfall = spendAction(c);
  return { passed, nightfall };
}

export function completeFieldDrill(c: Campaign, coach: Coach, score: number) {
  const drill = fieldDrill(c, coach);
  if (!drill || !Number.isFinite(score) || score < 0 || score > 1 || c.stamina < drill.cost) return;
  c.stamina -= drill.cost;
  const training = applyTraining(c, drill.stats, score);
  clampVitals(c);
  const passed = score >= PASS_SCORE;
  if (passed && coach === 'rock-lee') {
    c.flags['cadencia-lee'] = true;
    bond(c, coach, { respeito: 4, confianca: 4 }, 'Manteve o ritmo no nosso treino de taijutsu.');
  } else if (passed) {
    c.flags['condicionamento-guy-dia'] = c.day;
    bond(c, coach, { respeito: 3 }, 'Completou a série de condicionamento mantendo a guarda.');
  }
  addLog(c, `${drill.title} · ${Math.round(score * 100)} pontos. ${passed ? 'Série concluída.' : 'Treinou a postura.'}`);
  const nightfall = spendAction(c);
  return { passed, nightfall, gains: training.gains };
}
