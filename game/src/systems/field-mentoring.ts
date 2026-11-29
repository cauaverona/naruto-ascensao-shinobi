import type { Stat } from '../data/stats';
import { addLog, type Campaign } from '../state/campaign';
import { npcAgenda } from './npc-agenda';
import { applyTraining, clampVitals } from './progression';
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

export function fieldDrill(c: Campaign, coach: string): ({ coach: Coach } & (typeof DRILLS)[Coach]) | undefined {
  if (coach !== 'rock-lee' && coach !== 'guy') return;
  if (c.map !== 'campo' || c.quest !== 'aula' || c.period !== 1 || c.actions <= 0) return;
  if (!npcAgenda(c).some(({ id, map }) => id === coach && map === 'campo')) return;
  if (coach === 'rock-lee') {
    const { amizade, respeito } = c.npcs[coach].bond;
    if (c.flags['cadencia-lee'] || Math.max(amizade, respeito) < 10) return;
  } else if (!c.flags['cadencia-lee'] || c.flags['condicionamento-guy-dia'] === c.day) return;
  return { coach, ...DRILLS[coach] };
}

export function fieldMentoringProgress(c: Campaign): string | undefined {
  if (!c.flags['cadencia-lee']) return;
  if (!c.flags['condicionamento-guy-dia']) return 'Converse com Guy no Campo de Treino à tarde';
  return c.flags['condicionamento-guy-dia'] === c.day ? 'Série de Guy concluída hoje' : 'Nova série de Guy no Campo à tarde';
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
