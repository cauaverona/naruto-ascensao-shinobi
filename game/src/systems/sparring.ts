import type { Campaign, SparFocus, SparResult } from '../state/campaign';
import { train } from './progression';
import { bond } from './relations';

export const SPAR_RESULT_LABELS: Record<SparResult, string> = {
  vitoria: 'Você venceu',
  derrota: 'O parceiro venceu',
  rendicao: 'Você encerrou o treino',
};

const PRACTICE_NOTES: Record<SparFocus, string> = {
  Taijutsu: 'Entre com os pés firmes. Um golpe bem posto vale mais que uma sequência sem equilíbrio.',
  Resistência: 'Solte os ombros entre as defesas. Se mantiver a guarda sempre tensa, o fôlego acaba antes do último golpe.',
  Velocidade: 'Termine a passada com os dois pés prontos para mudar de direção.',
  Bukijutsu: 'Troque de ângulo antes do próximo arremesso. Da mesma distância fica fácil prever onde mirar.',
  Percepção: 'Observe quando o adversário muda o apoio. É ali que você descobre se ele vai avançar ou recuar.',
};

function reviewFocus(actions: Readonly<Record<string, number>>): SparFocus {
  const scores = [
    { stat: 'Taijutsu', count: actions.taijutsu ?? 0 },
    { stat: 'Resistência', count: actions.defend ?? 0 },
    { stat: 'Velocidade', count: (actions.advance ?? 0) + (actions.retreat ?? 0) },
    { stat: 'Bukijutsu', count: (actions.kunai ?? 0) + (actions.shuriken ?? 0) },
  ] as const;
  const principal = scores.reduce((best, entry) => entry.count > best.count ? entry : best);
  return principal.count > 0 ? principal.stat : 'Percepção';
}

export function recordSparring(c: Campaign, id: string, result: SparResult, actions: Readonly<Record<string, number>>) {
  const npc = c.npcs[id];
  if (!npc?.alive || npc.sparredDay === c.day) return false;
  const past = npc.sparring;
  npc.sparredDay = c.day;
  npc.sparring = {
    wins: (past?.wins ?? 0) + Number(result === 'vitoria'),
    losses: (past?.losses ?? 0) + Number(result === 'derrota'),
    submissions: (past?.submissions ?? 0) + Number(result === 'rendicao'),
    last: { day: c.day, result, focus: reviewFocus(actions), reviewed: false },
  };
  return true;
}

export function sparringReview(c: Campaign, id: string) {
  const npc = c.npcs[id];
  const last = npc?.sparring?.last;
  if (!npc?.alive || !last || last.reviewed || last.result === 'rendicao') return;
  const reaction = last.result === 'vitoria'
    ? 'Você encontrou uma abertura no nosso último treino. Vale rever o que funcionou.'
    : 'No último treino, eu encontrei uma abertura. Vamos ver em que momento ela apareceu.';
  return { last, lines: [reaction, PRACTICE_NOTES[last.focus]] };
}

export function finishSparringReview(c: Campaign, id: string, choice: 'tecnica' | 'parceria') {
  const review = sparringReview(c, id);
  if (!review) return;
  review.last.reviewed = true;
  if (choice === 'parceria') {
    bond(c, id, { amizade: 3, confianca: 3 }, 'Conversou comigo sobre o trabalho em dupla depois de um treino de luta.');
    return { points: 0 };
  }
  const points = train(c, review.last.focus, 0.35);
  bond(c, id, { respeito: 2, confianca: 2 }, 'Reviu comigo a abertura que decidiu um treino de luta.');
  return { focus: review.last.focus, points };
}

export function friendlyBattleResult(won: boolean, reason: 'ko' | 'yield' | 'time'): SparResult {
  return won ? 'vitoria' : reason === 'yield' ? 'rendicao' : 'derrota';
}
